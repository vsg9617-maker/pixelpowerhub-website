        const birthInput = document.getElementById('birthdate');
        const resultBox = document.getElementById('resultBox');
        const errorBox = document.getElementById('errorMessage');

        function calculateAge() {
            const birthdate = birthInput.value;
            
            // Validation
            if (!birthdate) {
                showError("Please select your birth date.");
                return;
            }

            const birth = new Date(birthdate + "T12:00:00");
            const now = new Date();
            now.setHours(12, 0, 0, 0);

            if (isNaN(birth.getTime())) {
                showError("Please enter a valid date.");
                return;
            }

            if (birth > now) {
                showError("Birth date cannot be in the future.");
                return;
            }

            // Calculations.
            // The old version borrowed days from "the month before today" and
            // stopped there, so a birth date late in a month could produce a
            // negative day count (for example born 31 January, checked on
            // 1 March: "0 years, 1 months, -2 days"). This version counts
            // whole months first and then measures the remaining days from
            // that exact anchor date, which cannot go negative.
            const monthsTotal = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
            const monthsElapsed = now.getDate() < birth.getDate() ? monthsTotal - 1 : monthsTotal;

            function addMonthsClamped(date, count) {
                const anchor = new Date(date.getFullYear(), date.getMonth() + count, 1);
                const lastDay = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0).getDate();
                anchor.setDate(Math.min(date.getDate(), lastDay));
                return anchor;
            }

            const anchor = addMonthsClamped(birth, Math.max(0, monthsElapsed));
            const years = Math.floor(Math.max(0, monthsElapsed) / 12);
            const months = Math.max(0, monthsElapsed) % 12;
            // Compare whole calendar days only: `now` is midday and the anchor
            // is midnight, so a raw subtraction would round up and report one
            // day too many (and "1 days" for a birth date of today).
            const dayNumber = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
            const days = Math.max(0, Math.round(dayNumber(now) - dayNumber(anchor)));

            // Next Birthday Calculation. We build this at the same time-of-day
            // (12:00) as `now` so that a birthday falling on today's date
            // compares as "today" (0 days away) instead of being pushed a
            // full year ahead by a midnight-vs-noon mismatch.
            let nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate(), 12, 0, 0, 0);

            // Leap year handling (Feb 29)
            if (birth.getMonth() === 1 && birth.getDate() === 29 && nextBirthday.getMonth() !== 1) {
                nextBirthday = new Date(now.getFullYear(), 2, 1, 12, 0, 0, 0);
            }

            if (nextBirthday < now) {
                nextBirthday.setFullYear(now.getFullYear() + 1);
            }

            const diffTime = nextBirthday - now;
            const daysToBirthday = Math.round(diffTime / (1000 * 60 * 60 * 24));

            // UI Update
            errorBox.style.display = "none";
            const birthdayLine = daysToBirthday === 0
                ? "🎉 Today is your birthday!"
                : `Your next birthday is in ${daysToBirthday} day${daysToBirthday === 1 ? '' : 's'}.`;
            resultBox.innerText = `You are ${years} years, ${months} months, and ${days} days old. ${birthdayLine}`;
            resultBox.style.display = "block";
            resultBox.focus();
        }

        function resetForm() {
            birthInput.value = "";
            resultBox.style.display = "none";
            errorBox.style.display = "none";
            birthInput.focus();
        }

        function showError(msg) {
            resultBox.style.display = "none";
            errorBox.innerText = msg;
            errorBox.style.display = "block";
        }
