const ebookActivateLink = document.querySelector('.ebookActivateLink');
const campusEbookLink = document.querySelector('a.campusEbookLink');

if (ebookActivateLink) {
  const col12 = ebookActivateLink.parentElement;
  const popupInfo = document.createElement('p');
  popupInfo.innerHTML = `Pop-ups need to be enabled for this page. <a href="https://text.uwbookstore.com/SiteText?id=64669">View Instructions</a> for enabling pop-ups.`;

  ebookActivateLink.textContent = `Click here to activate in-store purchase.`;

  const bookmarkNote = document.createElement('div');
  bookmarkNote.classList.add('callout', 'callout-warning', 'text-center');
  bookmarkNote.style.textWrap = 'balance';
  bookmarkNote.innerHTML = `<strong>Bookmark this page for VitalSource e-books only!</strong> From this point forward you will be accessing your e-book only through here.`;

  col12.classList.add('content-grid', 'mt-2');
  col12.classList.remove('col-12');
  col12.style.gap = '15px';

  const vitalSourceEx = document.createElement('div');
  vitalSourceEx.innerHTML = `<a href="${ebookActivateLink}">Click here to activate a VitalSource purchase.</a> <span class="example-text">Example: Y2N3A4G5X6W7Y8W959S (20 Character Code)</span>`;

  const campusEbookEx = document.createElement('div');
  campusEbookEx.innerHTML = `<a href="${campusEbookLink}" target="_blank">Click here to access any Campus eBookstore purchase.</a> <span class="example-text">Example: A1B2-C3D4-E5F6 (12 Character Code)</span>`;

  col12.append(vitalSourceEx);
  ebookActivateLink.style.display = 'none';
  col12.append(campusEbookEx);
  col12.append(popupInfo);

  col12.append(bookmarkNote);
}

const ebookActivateMessageMain = document.querySelector(
  'p#ebookActivateMessageMain',
);

if (ebookActivateMessageMain) {
  const ubsShelfTags = document.createElement('div');
  ubsShelfTags.id = 'ubs-shelf-tags';
  ubsShelfTags.innerHTML = `
  <div class="container">
    <div class="row">
      <div class="col-12 text-center">
        <h3>VitalSource Tag</h3>
        <img src="https://i.univbkstr.com/text/images/vitalSource.jpg" class="img-fluid mt-2" alt="CEI Code">
      </div>
    </div>
  </div>
  `;

  ebookActivateMessageMain.after(ubsShelfTags);

  const inputGroup = document.querySelector('.providerSelect');
  inputGroup.parentElement.style.marginInline = 'auto';
  inputGroup.parentElement.classList.remove('top10');
  inputGroup.parentElement.classList.add('mt-5');
  if (CSS.supports('appearance', 'base-select')) {
    inputGroup.setAttribute('size', '4');
  }

  const options = document.querySelectorAll('.providerSelect option');
  console.log(options);

  // options[0].style.display = 'none';
  options[2].style.display = 'none';
  // options[1].selected = 'true';
}

// $(document).ready(function () {
//   $('a.ebookActivateLink').text('Click here to activate in-store purchase.');
//   $('a.pageHelp[href="help/eBookActivate.htm"]').hide();
//   // $('select.providerSelect option[value="2"]').remove();
//   $('div.panel-heading:empty').hide();
//   $('<p class="hide">Testing...</p>').insertAfter('a.campusEbookLink');
//   $('<div id="ubs-shelf-tags"></div>')
//     .html(
//       [
//         '<div class="row">',
//         '<div class="col-md-6 text-center">',
//         '<h3>VitalSource Tag</h3><br>',
//         '<img src="https://i.univbkstr.com/text/images/vitalSource.jpg" class="img-responsive" alt="CEI Code">',
//         '</div>',
//         '<div class="col-md-6 text-center">',
//         '<h3>Campus eBookstore Tag</h3>',
//         '<img src="https://i.univbkstr.com/text/images/cei-code.jpg" class="img-responsive" alt="CEI Code">',
//         '</div>',
//         '</div>',
//       ].join('\n')
//     )
//     .insertAfter('p#ebookActivateMessageMain');
// });
