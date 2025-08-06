document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const student_id = document.getElementById("student_id").value;
    const password1 = document.getElementById("password1").value;
    const password2 = document.getElementById("password2").value;
    const resultBox = document.getElementById("signupResult");

    try {
      const response = await fetch("http://127.0.0.1:8000/signup/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student_id, password1, password2 }),
      });

      const data = await response.json();

      if (response.ok) {
        resultBox.innerHTML = `<div class="alert alert-success">🎉 회원가입 성공!</div>`;
        form.reset();
      } else {
        let errorMsg = Object.entries(data.errors)
          .map(([key, val]) => `${key}: ${val.join(", ")}`)
          .join("<br>");
        resultBox.innerHTML = `<div class="alert alert-danger">${errorMsg}</div>`;
      }
    } catch (err) {
      resultBox.innerHTML = `<div class="alert alert-danger">서버 연결 실패: ${err.message}</div>`;
    }
  });
});
