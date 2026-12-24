    let audioBuffer = null;
    let trimmedBlob = null;
    let start = 0;
    let end = 0;

    const mainAudio = document.getElementById('mainAudio');
    const previewAudio = document.getElementById('previewAudio');
    const status = document.getElementById('status');

    // File Import
    document.getElementById('audioFile').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        mainAudio.src = url;
        
        status.innerText = "Loading audio data...";
        
        try {
            const arrayBuffer = await file.arrayBuffer();
            const ctx = new AudioContext();
            audioBuffer = await ctx.decodeAudioData(arrayBuffer);
            ctx.close();
        } catch (err) {
            audioBuffer = null;
            document.getElementById('editor').style.display = 'none';
            status.innerText = "This file could not be read as audio. Please try a WAV, MP3, M4A or OGG file.";
            return;
        }

        document.getElementById('editor').style.display = 'block';
        status.innerText = "Audio loaded. Use the Set Start Point and Set End Point buttons to choose the part to keep.";
    });

    mainAudio.onloadedmetadata = () => {
        end = mainAudio.duration;
        document.getElementById('endTime').innerText = end.toFixed(2);
        updateTimeDisplay();
    };

    mainAudio.ontimeupdate = updateTimeDisplay;

    function updateTimeDisplay() {
        document.getElementById('timeInfo').innerText = 
            `Time: ${mainAudio.currentTime.toFixed(2)} / ${mainAudio.duration.toFixed(2)} seconds`;
    }

    function setPoint(type) {
        if (type === 'start') {
            start = mainAudio.currentTime;
            document.getElementById('startTime').innerText = start.toFixed(2);
        } else {
            end = mainAudio.currentTime;
            document.getElementById('endTime').innerText = end.toFixed(2);
        }
        document.getElementById('trimBtn').disabled = (start >= end);
    }

    // Trimming Logic
    async function handleTrim() {
        if (!audioBuffer) {
            status.innerText = "Please choose an audio file first.";
            return;
        }
        if (start >= end) {
            status.innerText = "The end point must come after the start point. Move the audio, then set the points again.";
            return;
        }
        status.innerText = "Trimming... please wait.";

        const sr = audioBuffer.sampleRate;
        const frameCount = Math.floor((end - start) * sr);
        const ctx = new AudioContext();
        const outBuffer = ctx.createBuffer(audioBuffer.numberOfChannels, frameCount, sr);

        for (let ch = 0; ch < audioBuffer.numberOfChannels; ch++) {
            const data = audioBuffer.getChannelData(ch);
            outBuffer.copyToChannel(data.subarray(Math.floor(start * sr), Math.floor(end * sr)), ch);
        }

        trimmedBlob = bufferToWav(outBuffer);
        previewAudio.src = URL.createObjectURL(trimmedBlob);
        document.getElementById('previewSection').style.display = 'block';
        status.innerText = "Trimmed! Preview and save below.";
        ctx.close();
    }

    async function handleSave() {
        if (!trimmedBlob) {
            status.innerText = "Trim the audio first, then save it.";
            return;
        }
        const format = document.getElementById('exportFormat').value;
        let finalBlob = trimmedBlob;

        if (format === 'mp3') {
            status.innerText = "Preparing the MP3 encoder...";
            try {
                await loadMp3Encoder();
                status.innerText = "Converting to MP3... this may take a moment.";
                const ctx = new AudioContext();
                const arrayBuffer = await trimmedBlob.arrayBuffer();
                const decoded = await ctx.decodeAudioData(arrayBuffer);
                const bitrate = parseInt(document.getElementById('mp3Bitrate').value, 10) || 192;
                finalBlob = await bufferToMp3(decoded, bitrate);
                ctx.close();
            } catch (err) {
                status.innerText = "MP3 export is unavailable right now. Choose WAV format and save again.";
                return;
            }
        }

        const url = URL.createObjectURL(finalBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `trimmed_pixelpower.${format}`;
        a.click();
        status.innerText = "File saved successfully!";
    }

    // Show the quality choice only when MP3 is the chosen output.
    const exportFormat = document.getElementById('exportFormat');
    const bitrateField = document.getElementById('bitrateField');
    exportFormat.addEventListener('change', function () {
        bitrateField.hidden = exportFormat.value !== 'mp3';
    });

    // The MP3 encoder is a 156 KB library that is only needed when someone
    // actually exports an MP3, so it is loaded on demand from this site
    // instead of from a CDN. Loading it from a CDN was blocked by the site's
    // own Content Security Policy, which meant MP3 export failed silently.
    let mp3EncoderLoading = null;
    function loadMp3Encoder() {
        if (typeof lamejs !== 'undefined') return Promise.resolve();
        if (mp3EncoderLoading) return mp3EncoderLoading;
        mp3EncoderLoading = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = '../../assets/js/vendor/lame.min.js';
            script.onload = () => resolve();
            script.onerror = () => { mp3EncoderLoading = null; reject(new Error('encoder failed to load')); };
            document.head.appendChild(script);
        });
        return mp3EncoderLoading;
    }

    // Helpers (WAV & MP3 Converters)
    function bufferToWav(buffer) {
        const num = buffer.numberOfChannels;
        const len = buffer.length * num * 2 + 44;
        const view = new DataView(new ArrayBuffer(len));
        let pos = 0;
        const write = s => { for (let i = 0; i < s.length; i++) view.setUint8(pos++, s.charCodeAt(i)); };
        write("RIFF"); view.setUint32(pos, len - 8, true); pos += 4;
        write("WAVEfmt "); view.setUint32(pos, 16, true); pos += 4;
        view.setUint16(pos, 1, true); pos += 2;
        view.setUint16(pos, num, true); pos += 2;
        view.setUint32(pos, buffer.sampleRate, true); pos += 4;
        view.setUint32(pos, buffer.sampleRate * num * 2, true); pos += 4;
        view.setUint16(pos, num * 2, true); pos += 2;
        view.setUint16(pos, 16, true); pos += 2;
        write("data"); view.setUint32(pos, len - pos - 4, true); pos += 4;
        for (let i = 0; i < buffer.length; i++) {
            for (let c = 0; c < num; c++) {
                const s = Math.max(-1, Math.min(1, buffer.getChannelData(c)[i]));
                view.setInt16(pos, s * 32767, true); pos += 2;
            }
        }
        return new Blob([view], { type: "audio/wav" });
    }

    async function bufferToMp3(audioBuffer, bitrate) {
        // Stereo files used to be exported as mono because only channel 0 was
        // ever encoded. Both channels are encoded now when the source has two.
        const channelCount = Math.min(2, audioBuffer.numberOfChannels);
        const encoder = new lamejs.Mp3Encoder(channelCount, audioBuffer.sampleRate, bitrate || 192);
        const left = audioBuffer.getChannelData(0);
        const right = channelCount > 1 ? audioBuffer.getChannelData(1) : null;
        const mp3 = [];

        const toPcm = (samples, from, to) => {
            const out = new Int16Array(to - from);
            for (let j = 0; j < out.length; j++) {
                out[j] = Math.max(-1, Math.min(1, samples[from + j])) * 32767;
            }
            return out;
        };

        for (let i = 0; i < left.length; i += 1152) {
            const to = Math.min(i + 1152, left.length);
            const pcmLeft = toPcm(left, i, to);
            const buf = right
                ? encoder.encodeBuffer(pcmLeft, toPcm(right, i, to))
                : encoder.encodeBuffer(pcmLeft);
            if (buf.length) mp3.push(buf);
        }
        const endBuf = encoder.flush();
        if (endBuf.length) mp3.push(endBuf);
        return new Blob(mp3, { type: "audio/mp3" });
    }
