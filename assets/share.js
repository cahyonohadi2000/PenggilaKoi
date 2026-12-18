document.querySelectorAll('.share-box').forEach(function (box) {
  var url = box.dataset.shareUrl, title = box.dataset.shareTitle;
  var copyBtn = box.querySelector('.share-copy'), nativeBtn = box.querySelector('.share-native');
  copyBtn.addEventListener('click', function () {
    var label = copyBtn.querySelector('span');
    var done = function () { label.textContent = 'Tersalin!'; copyBtn.classList.add('copied'); setTimeout(function () { label.textContent = 'Salin link'; copyBtn.classList.remove('copied'); }, 2000); };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(done); }
    else { var t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) {} t.remove(); }
  });
  if (navigator.share) {
    nativeBtn.hidden = false;
    nativeBtn.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); });
  }
});
