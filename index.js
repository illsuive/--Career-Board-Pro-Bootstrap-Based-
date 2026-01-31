function toggleModal(openBtnId, modalId, closeSelectors) {
  const modal = document.getElementById(modalId);
  const openBtn = document.getElementById(openBtnId);
  const closes = document.querySelectorAll(closeSelectors);

  if (!modal || !openBtn) return;

  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
  closes.forEach((btn) => {
    btn.addEventListener("click", () => modal.classList.add("hidden"));
  });
}

document.querySelectorAll(".applyBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById("applyModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
});
toggleModal("closeApply", "applyModal", "#closeApply", "#cancelApply");

toggleModal("openPostJob", "postJobModal", "#closePostJob", "#cancelPostJob");

// Handle Post Job Form Submission
const postJobForm = document.getElementById("postJobForm");
if (postJobForm) {
  postJobForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Gather form data
    const title = document.getElementById("pjTitle").value;
    const company = document.getElementById("pjCompany").value;
    const location = document.getElementById("pjLocation").value;
    const experience = document.getElementById("pjExp").value;
    const salary = document.getElementById("pjSalary").value;

    // Generate initials for logo placeholder
    const initials = company
      ? company
          .split(" ")
          .map((word) => word[0])
          .join("")
          .substring(0, 2)
          .toUpperCase()
      : "JP";

    // Create job card HTML structure
    const jobCardHTML = `
      <div class="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300">
        <div class="flex items-start justify-between">
          <div class="flex items-start gap-4">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-2xl font-bold">
              ${initials}
            </div>
            <div>
              <p class="text-sm text-slate-500">${company}</p>
              <h4 class="text-lg font-semibold text-slate-800 mt-0.5">
                ${title}
              </h4>
            </div>
          </div>
          <button class="text-slate-400 hover:text-indigo-600 transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>
        <div class="mt-4 flex items-center gap-4 text-sm">
          <div class="flex items-center gap-1.5 text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm8-1V5a1 1 0 00-1-1H9a1 1 0 00-1 1v1h6z" clip-rule="evenodd" /></svg>
            ${experience || "0 - 1 yr"}
          </div>
          <div class="flex items-center gap-1.5 text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M8.433 7.418c.158-.103.346-.195.574-.277a6.991 6.991 0 015.993 0c.228.082.416.174.574.277a1 1 0 01.52.878v1.404a1 1 0 01-.52.878c-.158.103-.346.195-.574.277a6.991 6.991 0 01-5.993 0c-.228-.082-.416-.174-.574-.277a1 1 0 01-.52-.878V8.296a1 1 0 01.52-.878z" /><path fill-rule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" /></svg>
            ${salary || "Not disclosed"}
          </div>
        </div>
        <div class="mt-4 flex items-center gap-2">
          <span class="px-3 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full">Full-time</span>
          <span class="px-3 py-1 text-xs font-medium bg-sky-100 text-sky-800 rounded-full">${location || "Remote"}</span>
        </div>
        <div class="mt-6">
          <button class="w-full px-4 py-2.5 bg-white border border-indigo-600 text-indigo-600 font-semibold text-sm rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">Apply Now</button>
        </div>
      </div>
    `;

    // Insert into the job list container
    const jobListContainer = document.getElementById("jobListContainer");
    if (jobListContainer) {
      jobListContainer.insertAdjacentHTML("afterbegin", jobCardHTML);
    }

    // Close modal and reset form
    const modal = document.getElementById("postJobModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    postJobForm.reset();
  });
}