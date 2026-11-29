// // Event listeners for navbar buttons
// document.getElementById('nav-employeeLogin').addEventListener('click', function(){
//     window.location.href = '#employeeLogin';
//   });
//   document.getElementById('nav-adminLogin').addEventListener('click', function(){
//     window.location.href = '#adminLogin';
//   });
//   document.getElementById('quick-signup').addEventListener('click', function(){
//     window.location.href = '#signup';
//   });

document.addEventListener("DOMContentLoaded", function () {
  const videoPlayer = document.querySelector(".video-panel video");
  if (videoPlayer) {
    videoPlayer.volume = 0.2; // Set volume to 50%
  }
});

// File location: js/script.js

function renderEmployeeSubNavbar() {
  const container = document.getElementById("employeeSubNavbar");
  if (!container) return;

  // Master list of links for Employee portal
  const links = [
    { label: "Dashboard", href: "employee.html" },
    { label: "File Complaint", href: "employeeFileComplaint.html" },
    { label: "Resolve Complaints", href: "employeeResolveComplaint.html" },
    { label: "Loan Approvals", href: "employeeLoans.html" },
    {
      label: "Approve Transactions > 50,000",
      href: "employeeTransactions.html",
    },
  ];

  // Detect current file name from URL path
  const currentPath =
    window.location.pathname.split("/").pop() || "employee.html";

  container.className = "sub-navbar";
  container.innerHTML = links
    .map((link) => {
      const isActive = currentPath === link.href ? 'class="active"' : "";
      return `<a href="${link.href}" ${isActive}>${link.label}</a>`;
    })
    .join("");
}

// Auto-run when DOM loads
document.addEventListener("DOMContentLoaded", renderEmployeeSubNavbar);

// Wake up the ML microservice in the background as soon as any page loads
document.addEventListener("DOMContentLoaded", function () {
  fetch("/api/warmup-ml").catch(() => {});
});
