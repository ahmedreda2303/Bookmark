var myModal = document.getElementById('myModal');
var closeBtn = document.getElementById('closeBtn');
var btnSubmit = document.getElementById('submitBtn');

var tableContent = document.getElementById('tableContent');

var websiteName = document.getElementById('bookmarkName');
var websiteURL = document.getElementById('bookmarkURL');

////////////////////////////////////

var isFormValid = false;
var websitesList = getWebsitesList();
displayWebsites();

///////////////////////////////////

btnSubmit.onclick = function () {
  validateFormOnSubmit();

  if (isFormValid) addWebsite();
  else showMyModal();
};

closeBtn.onclick = function () {
  myModal.close();
};

function showMyModal() {
  myModal.showModal();
}

////////////////////////////////////

function addWebsite() {
  var website = {
    name: websiteName.value,
    URL: websiteURL.value,
  };

  websitesList.push(website);

  saveWebsitesList();

  clearForm();
  displayWebsites();
}

function deleteWebsite(deleteIndex) {
  websitesList.splice(deleteIndex, 1);

  saveWebsitesList();

  displayWebsites();
}

function clearForm() {
  websiteName.value = null;
  websiteURL.value = null;

  websiteName.classList.remove('is-valid', 'is-invalid');
  websiteURL.classList.remove('is-valid', 'is-invalid');
}

///////////////////////////////////////

function saveWebsitesList() {
  localStorage.setItem('websites', JSON.stringify(websitesList));
}

function getWebsitesList() {
  if (!localStorage.getItem('websites')) return [];
  return JSON.parse(localStorage.getItem('websites'));
}

///////////////////////////////////////

function displayWebsites() {
  var dataHtml = '';

  for (var i = 0; i < websitesList.length; i++) {
    dataHtml += ` 
            <tr>
              <td>${i + 1}</td>
              <td>${websitesList[i].name}</td>

              <td>
              <a href="${
                websitesList[i].URL
              }" target="_blank" class="btn btn-success"> 
              <i class="fa-solid fa-eye pe-4"></i>Visit</a>
              </td>

              <td>
              <button onclick="deleteWebsite(${i})" class="btn btn-danger" >
              <i class="fa-solid fa-trash-can pe-3"></i>Delete</button>
              </td>
            </tr>
            `;
  }

  tableContent.innerHTML = dataHtml;
}

////////////////////////////////////////

function validateInput(type) {
  if (type === 'name') {
    var valid = isWebsiteNameValid();
    websiteName.classList.toggle('is-valid', valid);
    websiteName.classList.toggle('is-invalid', !valid);
  } else {
    var valid = iswebsiteURLvalid();
    websiteURL.classList.toggle('is-valid', valid);
    websiteURL.classList.toggle('is-invalid', !valid);
  }
}

function validateFormOnSubmit() {
  var isNameValid = isWebsiteNameValid();
  var isURLValid = iswebsiteURLvalid();

  websiteName.classList.toggle('is-valid', isNameValid);
  websiteName.classList.toggle('is-invalid', !isNameValid);

  websiteURL.classList.toggle('is-valid', isURLValid);
  websiteURL.classList.toggle('is-invalid', !isURLValid);

  isFormValid = isNameValid && isURLValid;
}

function isWebsiteNameValid() {
  var unique = true;
  var regex = /^.{3,}$/;
  for (var i = 0; i < websitesList.length; i++) {
    if (
      websitesList[i].name.toLowerCase() === websiteName.value.toLowerCase()
    ) {
      unique = false;
      break;
    }
  }

  return regex.test(websiteName.value) && unique;
}

function iswebsiteURLvalid() {
  var unique = true;
  var regex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w\s\.-]*)*\/?$/;
  for (var i = 0; i < websitesList.length; i++) {
    {
      if (websitesList[i].URL === websiteURL.value) {
        unique = false;
        break;
      }
    }
  }

  return regex.test(websiteURL.value) && unique;
}