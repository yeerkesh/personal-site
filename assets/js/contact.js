/*
 * contact.js — builds the mailto link in the browser so the email
 * address never appears in plain HTML.
 */
(function () {
  "use strict";

  var holder = document.querySelector("[data-email-user][data-email-domain]");
  if (!holder) {
    return;
  }

  var address = holder.getAttribute("data-email-user") + "@" + holder.getAttribute("data-email-domain");
  var link = document.createElement("a");
  link.href = "mailto:" + address;
  link.textContent = address;

  holder.textContent = "";
  holder.appendChild(link);
})();
