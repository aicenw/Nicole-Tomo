(function () {
  var PASSWORD_HASH = "ba12a607a32d3544ca5ebf288b0125b8bba9680765ab75959f33f9d1e35432d2";
  var STORAGE_KEY = "site-auth-ok";

  if (localStorage.getItem(STORAGE_KEY) === "1") {
    return;
  }

  document.documentElement.classList.add("locked");

  async function sha256Hex(text) {
    var data = new TextEncoder().encode(text);
    var digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map(function (b) { return b.toString(16).padStart(2, "0"); })
      .join("");
  }

  function showOverlay() {
    var overlay = document.createElement("div");
    overlay.className = "auth-overlay";
    overlay.innerHTML =
      '<form class="auth-box">' +
      '<p class="auth-title">请输入密码</p>' +
      '<input type="password" class="auth-input" autocomplete="off" autofocus>' +
      '<button type="submit" class="auth-submit">进入</button>' +
      '<p class="auth-error" hidden>密码错误，请重试</p>' +
      "</form>";
    document.body.appendChild(overlay);

    var form = overlay.querySelector(".auth-box");
    var input = overlay.querySelector(".auth-input");
    var error = overlay.querySelector(".auth-error");

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var hash = await sha256Hex(input.value);
      if (hash === PASSWORD_HASH) {
        localStorage.setItem(STORAGE_KEY, "1");
        document.documentElement.classList.remove("locked");
        overlay.remove();
      } else {
        error.hidden = false;
        input.value = "";
        input.focus();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showOverlay);
  } else {
    showOverlay();
  }
})();
