/* Public content remains readable. This is a deterrent, not access control. */
(() => {
  "use strict";
  const canEdit = target => target instanceof Element && target.closest(
    'textarea,input,select,[contenteditable="true"],[role="textbox"],[data-own-work]'
  );
  const box = document.createElement("div");
  box.className = "privacy-msg";
  box.hidden = true;
  box.setAttribute("role","status");
  const request = document.createElement("a");
  request.href = "/resume/#profile";
  request.textContent = "Request a copy";
  const dismiss = document.createElement("button");
  dismiss.textContent = "Close";
  dismiss.type = "button";
  dismiss.addEventListener("click",()=>box.hidden=true);
  box.append("Professional materials are private. ",request,".",dismiss);
  document.body.append(box);
  let timeout;
  function notice() {
    clearTimeout(timeout);
    box.hidden = false;
    timeout = setTimeout(()=>{ if (!box.matches(":focus-within")) box.hidden = true; },7000);
  }
  for (const action of ["copy","cut","dragstart"]) {
    document.addEventListener(action,event=>{
      if (canEdit(event.target) || canEdit(document.activeElement)) return;
      event.preventDefault();
      if (action !== "dragstart") notice();
    });
  }
  document.addEventListener("contextmenu",event=>{
    if (canEdit(event.target) || event.target.closest("a,button,summary")) return;
    if (event.target.closest("main,figure,img,article,dialog,section")) {
      event.preventDefault();
      notice();
    }
  });
  document.addEventListener("keydown",event=>{
    if (event.key === "Escape") box.hidden=true;
    if ((event.ctrlKey||event.metaKey) && !event.altKey && !event.shiftKey &&
        ["s","p"].includes(event.key.toLowerCase()) && !canEdit(event.target)) {
      event.preventDefault();
      notice();
    }
  });
  // Only assemble a mail link after an intentional request. No submission or tracking.
  for (const link of document.querySelectorAll("a[data-request]")) {
    link.addEventListener("click",event=>{
      const address=atob(link.dataset.request);
      if (!address || /[\r\n?]/.test(address)) return;
      event.preventDefault();
      const subject=encodeURIComponent(link.dataset.subject||"Professional enquiry");
      const body=encodeURIComponent(link.dataset.body||"Hello Joshua,\n\n");
      window.location.href="mailto:"+address+"?subject="+subject+"&body="+body;
    });
  }
  // Keep a large, keyboard-accessible view of technical diagrams without file actions.
  if (typeof HTMLDialogElement === "undefined") return;
  const dialog=document.createElement("dialog");
  dialog.className="private-view";
  dialog.setAttribute("aria-label","Enlarged figure");
  const caption=document.createElement("div");
  const close=document.createElement("button");
  close.type="button";close.textContent="Close";
  close.addEventListener("click",()=>dialog.close());
  caption.append("© Joshua Seyi Ibitoye",close);
  const photo=document.createElement("img");
  photo.draggable=false;
  dialog.append(caption,photo);
  document.body.append(dialog);
  for (const link of document.querySelectorAll("main a[href]")) {
    const url=new URL(link.href,document.baseURI);
    if (url.origin!==location.origin || !/\.(webp|png|jpeg|jpg|svg)$/i.test(url.pathname)) continue;
    const button=document.createElement("button");
    button.type="button";button.className="view-figure";button.setAttribute("aria-haspopup","dialog");
    button.append(...link.childNodes);
    button.addEventListener("click",()=>{
      photo.src=url.href;
      photo.alt=button.textContent.trim() || "Project figure";
      dialog.showModal();
    });
    link.replaceWith(button);
  }
})();
