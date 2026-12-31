function showWish(name) {
  const pages = {
    "Ammi": "ammi.html",
    "Dad": "nanna.html",
    "Sony": "sony.html",
    "Mustafa": "mustafa.html",
    "Nusrath": "nusrath.html",
    "Aarish": "aarish.html",
    "Alfiza": "alfiza.html",
    "Asif Jiju": "jiju.html"
  };

  if (pages[name]) {
    window.location.href = pages[name];
  }
}
