/* Contact page: booking timeline widget (date/time picker -> Web3Forms).
   Web3Forms (web3forms.com) relays the submission to EMAIL and, if the
   "Auto Response Email" toggle is turned on for this access key in the
   Web3Forms dashboard, sends the sender a thank-you confirmation too —
   there's no per-request field for that, it's a dashboard setting. */
(function () {
  "use strict";

  var dateInput = document.getElementById("bk-date");
  if (dateInput) {
    var EMAIL = "its.hamzish@gmail.com";
    var WEB3FORMS_ACCESS_KEY = "1255e49e-cbae-4419-a133-60454ddf2ac2";
    var dayLabel = document.getElementById("bk-day-label");
    var err = document.getElementById("bk-err");
    var timeInput = document.getElementById("bk-time-input");
    var ampmSel = document.getElementById("bk-ampm");
    var picked = { day: null, label: "", time: null, timeLabel: "" };

    // next 14 days, Sundays off
    var d = new Date();
    d.setDate(d.getDate() + 1);
    dateInput.min = d.toISOString().slice(0, 10);
    var last = new Date(d);
    last.setDate(last.getDate() + 13);
    dateInput.max = last.toISOString().slice(0, 10);

    var updateLabel = function () {
      dayLabel.textContent = picked.label && picked.timeLabel
        ? picked.label + " · " + picked.timeLabel
        : (picked.label || "no day set");
    };

    dateInput.addEventListener("change", function () {
      var chosen = new Date(dateInput.value + "T00:00:00");
      if (chosen.getDay() === 0) {
        err.textContent = "Sundays are off — pick another day.";
        err.hidden = false;
        dateInput.value = "";
        picked.day = null;
        picked.label = "";
        updateLabel();
        return;
      }
      err.hidden = true;
      picked.day = dateInput.value;
      picked.label = chosen.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
      updateLabel();
    });

    var updateTime = function () {
      var m = /^([1-9]|1[0-2]):([0-5][0-9])$/.exec(timeInput.value.trim());
      if (!m || !ampmSel.value) {
        picked.time = null;
        picked.timeLabel = "";
        updateLabel();
        return;
      }
      var hour = m[1], min = m[2];
      var h24 = parseInt(hour, 10) % 12;
      if (ampmSel.value === "PM") h24 += 12;
      picked.time = (h24 < 10 ? "0" + h24 : h24) + ":" + min;
      picked.timeLabel = hour + ":" + min + " " + ampmSel.value + " PKT";
      updateLabel();
    };
    timeInput.addEventListener("input", updateTime);
    ampmSel.addEventListener("change", updateTime);

    var submitBtn = document.getElementById("bk-submit");
    submitBtn.addEventListener("click", function () {
      var name = document.getElementById("bk-name").value.trim();
      var mail = document.getElementById("bk-mail").value.trim();
      var type = document.getElementById("bk-type").value;
      var brief = document.getElementById("bk-brief").value.trim();
      err.hidden = true;
      var problem = null;
      if (!picked.day) problem = "Pick a day on the timeline first.";
      else if (!picked.time) problem = timeInput.value.trim() ? "Enter a valid time like 2:30, and pick AM or PM." : "Enter a time and pick AM or PM.";
      else if (name.length < 2) problem = "Add your name.";
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) problem = "That email does not look right.";
      if (problem) {
        err.textContent = problem;
        err.hidden = false;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "Booking request: " + picked.label + " at " + picked.timeLabel,
          from_name: name,
          email: mail,
          Name: name,
          "Project type": type,
          Date: picked.label,
          Time: picked.timeLabel,
          Brief: brief || "(none)"
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (!data.success) throw new Error(data.message || "Send failed");
          document.getElementById("bk-inner").hidden = true;
          var done = document.getElementById("bk-done");
          document.getElementById("bk-done-tc").textContent = "MARKER SET · " + picked.label + " · " + picked.timeLabel;
          done.hidden = false;
        })
        .catch(function () {
          err.textContent = "Could not send — email me directly at " + EMAIL + ".";
          err.hidden = false;
          submitBtn.disabled = false;
          submitBtn.textContent = "Book a call";
        });
    });
  }
})();
