var idContact = document.getElementById('idContact');
var saveContactBtn = document.getElementById('saveContactBtn');
// console.log(idContact);
var fullNameInput = document.getElementById('fullNameInput');
var phoneNumberInput = document.getElementById('phoneNumberInput');
var emailAddressInput = document.getElementById('emailAddressInput');
var addressInput = document.getElementById('addressInput');
var isFavoriteInput = document.getElementById('isFavoriteInput');
var isEmergencyInput = document.getElementById('isEmergencyInput');
var groupSelectInput = document.getElementById("groupSelectInput");
var contactsContainer = document.getElementById("contactsContainer");
var totalCount = document.getElementById('totalCount')
var favoritesCount = document.getElementById('favoritesCount')
var emergencyCount = document.getElementById('emergencyCount')
var favoritesWidgetList = document.getElementById('favoritesWidgetList');
var emergencyWidgetList = document.getElementById('emergencyWidgetList');
var searchInput = document.getElementById('searchInput');
var contactsUsAll = [];
var contactsFavorite = [];
var contactsEmergency = [];
var contactUsObj = {};
var mode = 'create'; 
var editIndex;
if(localStorage.getItem("contactsUsAll")){
    contactsUsAll = JSON.parse(localStorage.getItem("contactsUsAll"));
    displayAllContacts();
}
if (localStorage.getItem("contactsFavorite")) {
    contactsFavorite = JSON.parse(localStorage.getItem("contactsFavorite"));
    displayAllContacts();
    displayFavoriteContacts();
    console.log("contactsFavorite" , contactsFavorite.length);
    
}
if (localStorage.getItem("contactsEmergency")) {
    contactsEmergency = JSON.parse(localStorage.getItem("contactsEmergency"));
    displayAllContacts();
    displayEmergencyContacts();
}
var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{3,50}$/; 
var phoneRegex = /^01[0125][0-9]{8}$/; 
var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/; 

function validateInput(inputElement, regex) {
    if (regex.test(inputElement.value)) {
        inputElement.classList.add("is-valid"); 
        inputElement.classList.remove("is-invalid");
        return true;
    } else {
        inputElement.classList.add("is-invalid"); 
        inputElement.classList.remove("is-valid");
        return false;
    }
}

fullNameInput.addEventListener("input", function() { 
    validateInput(fullNameInput, nameRegex); 
});

phoneNumberInput.addEventListener("input", function() { 
    validateInput(phoneNumberInput, phoneRegex); 
});

emailAddressInput.addEventListener("input", function() { 
    validateInput(emailAddressInput, emailRegex); 
});

saveContactBtn.addEventListener('click', function (e) {
    e.preventDefault();

    var isNameValid = validateInput(fullNameInput, nameRegex);
    var isPhoneValid = validateInput(phoneNumberInput, phoneRegex);
    var isEmailValid = validateInput(emailAddressInput, emailRegex);

    if (isNameValid && isPhoneValid && isEmailValid) {

        var contactUsObj = {
            name: fullNameInput.value,
            phone: phoneNumberInput.value,
            email: emailAddressInput.value,
            address: addressInput.value,
            isFavorite: isFavoriteInput.checked,
            isEmergency: isEmergencyInput.checked,
            group: groupSelectInput.value
        };

        // 1️⃣ تحديد هل العملية إضافة أم تعديل
        if (mode === "create") {
            contactsUsAll.push(contactUsObj);

            Swal.fire({
                title: "تم الحفظ!",
                text: "تمت إضافة جهة الاتصال بنجاح",
                icon: "success",
                draggable: true,
                timer: 2000,
                showConfirmButton: false
            });

        } else if (mode === "edit") {
            contactsUsAll[editIndex] = contactUsObj; // استبدال العنصر القديم بالجديد
            mode = "create"; // إعادة الوضع للافتراضي
            saveContactBtn.innerHTML = "Add Contact"; // إرجاع النص الأساسي للزرار

            Swal.fire({
                title: "تم التحديث!",
                text: "تم تعديل جهة الاتصال بنجاح",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            });
        }

        // 2️⃣ تصفية المفضلة والطوارئ من المصفوفة الرئيسية مباشرة لضمان عدم التكرار
        contactsFavorite = contactsUsAll.filter(function (contact) {
            return contact.isFavorite === true;
        });

        contactsEmergency = contactsUsAll.filter(function (contact) {
            return contact.isEmergency === true;
        });

        // 3️⃣ حفظ كل المصفوفات في الـ Local Storage
        localStorage.setItem("contactsUsAll", JSON.stringify(contactsUsAll));
        localStorage.setItem("contactsFavorite", JSON.stringify(contactsFavorite));
        localStorage.setItem("contactsEmergency", JSON.stringify(contactsEmergency));

        // 4️⃣ تنظيف الفورم وتحديث العرض وقفل المودال
        clearForm();
        displayAllContacts();
        displayFavoriteContacts();
        displayEmergencyContacts();

        document.querySelector('[data-bs-dismiss="modal"]').click();

    } else {
        Swal.fire({
            title: "بيانات غير صالحة!",
            text: "برجاء التأكد من كتابة الاسم، التليفون، والإيميل بشكل صحيح.",
            icon: "error",
            confirmButtonColor: "#d33"
        });
    }
});
function clearForm() {
    fullNameInput.value = "";
    phoneNumberInput.value = "";
    emailAddressInput.value = "";
    addressInput.value = "";
    isFavoriteInput.checked = false;
    isEmergencyInput.checked = false;
    groupSelectInput.value = ""; 
}

function displayAllContacts() {
    var box = '';
    for(var i = 0 ; i < contactsUsAll.length ; i++){
        box += `
        <div class="col-md-6">
                        <div class="card contact-card border-0 shadow-sm rounded-4 p-3 position-relative">

                            <!-- Card Header: Avatar & Name -->
                            <div class="d-flex align-items-center gap-3 mb-3">
                                <div class="position-relative">
                                    <div
                                        class="avatar-circle bg-teal text-white fw-bold d-flex align-items-center justify-content-center">
                                        ME
                                    </div>
                                    <!-- Badges on Avatar -->
                                    ${
                                        contactsUsAll[i].isFavorite ? `
                                        <span
                                        class="badge-icon bg-warning text-white position-absolute top-0 end-0 rounded-circle">
                                        <i
                                            class="fa-solid fa-star"></i></span>` : ``
                                    }
                                    ${
                                        contactsUsAll[i].isEmergency ? `
                                        <span
                                        class="badge-icon bg-danger text-white position-absolute bottom-0 end-0 rounded-circle"><i
                                            class="fa-solid fa-heart"></i></span>
                                        ` : ``
                                    }
                                </div>
                                <div>
                                    <h3 class="h6 fw-bold mb-1">${contactsUsAll[i].name}</h3>
                                    <div class="text-muted small d-flex align-items-center gap-2">
                                        <i class="fa-solid fa-phone text-primary"></i>
                                        <span>${contactsUsAll[i].phone}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Contact Details -->
                            <div class="contact-details small text-muted mb-3 d-flex flex-column gap-2">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="fa-solid fa-envelope text-purple"></i>
                                    <span>${contactsUsAll[i].email}</span>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <i class="fa-solid fa-location-dot text-success"></i>
                                    <span> ${contactsUsAll[i].address} </span>
                                </div>
                            </div>

                            <!-- Group Tags -->
                            <div class="d-flex gap-2 mb-3">
                                <span class="badge bg-primary-subtle text-primary rounded-pill px-3 py-1">${contactsUsAll[i].group}</span>
                                ${contactsUsAll[i].isEmergency ? `
                                    <span class="badge bg-danger-subtle text-danger rounded-pill px-3 py-1">
                                        <i class="fa-solid fa-heart me-1"></i>Emergency
                                    </span>
                                ` : ''}
                            </div>

                            <hr class="my-2 text-light">

                            <!-- Action Buttons Bar -->
                            <div class="d-flex align-items-center justify-content-between pt-2">
                                <div class="d-flex gap-2">
                                    <a href="tel:${contactsUsAll[i].phone}"
                                        class="btn btn-action btn-light-success text-success rounded-circle"
                                        title="Call">
                                        <i class="fa-solid fa-phone"></i>
                                    </a>
                                    <a href="mailto:${contactsUsAll[i].email}"
                                        class="btn btn-action btn-light-purple text-purple rounded-circle"
                                        title="Email">
                                        <i class="fa-solid fa-envelope"></i>
                                    </a>
                                </div>
                                <div class="d-flex gap-2">
                                    <!-- Toggle Favorite Button -->
                                    <button onclick="toggleFavorite(${i})" 
                                            class="btn btn-action btn-light ${contactsUsAll[i].isFavorite ? 'text-warning' : 'text-secondary'} rounded-circle"
                                            title="Toggle Favorite">
                                        <i class="fa-solid fa-star"></i>
                                    </button>

                                    <!-- Toggle Emergency Button -->
                                    <button onclick="toggleEmergency(${i})" 
                                            class="btn btn-action btn-light ${contactsUsAll[i].isEmergency ? 'text-danger' : 'text-secondary'} rounded-circle"
                                            title="Toggle Emergency">
                                        <i class="fa-solid fa-heart"></i>
                                    </button>
                                    <button onclick="editContact(${i})" class="btn btn-action btn-light text-secondary rounded-circle" title="Edit">
                                        <i class="fa-solid fa-pen"></i>
                                    </button>
                                    <button onclick="deleteItem(${i})" class="btn btn-action btn-light text-secondary rounded-circle"
                                        title="Delete">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
        `
    }
    contactsContainer.innerHTML = box;
    if(contactsUsAll.length){
        totalCount.innerHTML = contactsUsAll.length
    }else{
        totalCount.innerHTML = 0;
    }
    if(contactsFavorite.length){
        favoritesCount.innerHTML = contactsFavorite.length
        console.log("contactsFavorite Lenght " , contactsFavorite.length);
        
    }else{
        favoritesCount.innerHTML = 0
    }
    if(contactsEmergency.length){
        emergencyCount.innerHTML = contactsEmergency.length
    }else{
        emergencyCount.innerHTML = 0
    }
}



function displayFavoriteContacts() {
    var box = '';

    if (contactsFavorite.length === 0) {
        favoritesWidgetList.innerHTML = `<div class="text-center text-muted py-4 small fw-semibold" id="favEmptyState">No favorites yet</div>`;
        return; 
    }
    for (var i = 0; i < contactsFavorite.length; i++) {
        
        var avatarLetters = contactsFavorite[i].name.substring(0, 2).toUpperCase();

        box += `
        <div class="bg-light p-2 rounded-3 d-flex align-items-center justify-content-between border-0 mb-2">
            <div class="d-flex align-items-center gap-3">
                <!-- Avatar -->
                <div class="bg-teal text-white fw-bold rounded-3 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px; font-size: 0.9rem;">
                    ${avatarLetters}
                </div>
                <!-- Info -->
                <div>
                    <h4 class="h6 fw-bold mb-0 text-dark">${contactsFavorite[i].name}</h4>
                    <small class="text-muted" style="font-size: 0.8rem;">${contactsFavorite[i].phone}</small>
                </div>
            </div>
            <!-- Call Button -->
            <a href="tel:${contactsFavorite[i].phone}" class="btn btn-sm d-flex align-items-center justify-content-center rounded-3" style="width: 36px; height: 36px; background-color: #d1fae5; color: #059669;">
                <i class="fa-solid fa-phone"></i>
            </a>
        </div>
        `;
    }
    favoritesWidgetList.innerHTML = box;
}
function displayEmergencyContacts() {
    var box = '';

    if (contactsEmergency.length === 0) {
        emergencyWidgetList.innerHTML = `<div class="text-center text-muted py-4 small fw-semibold" id="emgEmptyState">No emergency contacts</div>`;
        return; 
    }

    for (var i = 0; i < contactsEmergency.length; i++) {
        
        var avatarLetters = contactsEmergency[i].name.substring(0, 2).toUpperCase();
        box += `
        <div class="bg-light p-2 rounded-3 d-flex align-items-center justify-content-between border-0 mb-2">
            <div class="d-flex align-items-center gap-3">
                <!-- Avatar -->
                <div class="bg-teal text-white fw-bold rounded-3 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px; font-size: 0.9rem;">
                    ${avatarLetters}
                </div>
                <!-- Info -->
                <div>
                    <h4 class="h6 fw-bold mb-0 text-dark">${contactsEmergency[i].name}</h4>
                    <small class="text-muted" style="font-size: 0.8rem;">${contactsEmergency[i].phone}</small>
                </div>
            </div>
            <!-- Call Button (تم تغيير اللون للأحمر ليتناسب مع الطوارئ) -->
            <a href="tel:${contactsEmergency[i].phone}" class="btn btn-sm d-flex align-items-center justify-content-center rounded-3" style="width: 36px; height: 36px; background-color: #ffe4e6; color: #e11d48;">
                <i class="fa-solid fa-phone"></i>
            </a>
        </div>
        `;
    }
        emergencyWidgetList.innerHTML = box;
}
function toggleFavorite(index) {
    contactsUsAll[index].isFavorite = !contactsUsAll[index].isFavorite;

    contactsFavorite = contactsUsAll.filter(function(contact) {
        return contact.isFavorite === true;
    });

    localStorage.setItem("contactsUsAll", JSON.stringify(contactsUsAll));
    localStorage.setItem("contactsFavorite", JSON.stringify(contactsFavorite));

    displayAllContacts();
    displayFavoriteContacts();
}
function toggleEmergency(index) {
    contactsUsAll[index].isEmergency = !contactsUsAll[index].isEmergency;

    contactsEmergency = contactsUsAll.filter(function(contact) {
        return contact.isEmergency === true;
    });

    localStorage.setItem("contactsUsAll", JSON.stringify(contactsUsAll));
    localStorage.setItem("contactsEmergency", JSON.stringify(contactsEmergency));

    displayAllContacts();
    displayEmergencyContacts();
}

function deleteItem(index) {


    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            contactsUsAll.splice(index, 1);
            contactsFavorite = contactsUsAll.filter(function(contact) {
                return contact.isFavorite === true;
            });
            contactsEmergency = contactsUsAll.filter(function(contact) {
                return contact.isEmergency === true;
            });
            localStorage.setItem("contactsUsAll", JSON.stringify(contactsUsAll));
            localStorage.setItem("contactsFavorite", JSON.stringify(contactsFavorite));
            localStorage.setItem("contactsEmergency", JSON.stringify(contactsEmergency));
            displayAllContacts();
            displayFavoriteContacts();
            displayEmergencyContacts();
        if (result.isConfirmed) Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
    });
    });

    
}
function editContact(index) {
    console.log(index);
    console.log(contactsUsAll[index]);
    fullNameInput.value = contactsUsAll[index].name;
    emailAddressInput.value = contactsUsAll[index].email;
    phoneNumberInput.value = contactsUsAll[index].phone;
    isFavoriteInput.checked = contactsUsAll[index].isFavorite;
    isEmergencyInput.checked = contactsUsAll[index].isEmergency;
    groupSelectInput.value = contactsUsAll[index].group;
    editIndex = index
    mode = "edit"
    saveContactBtn.innerHTML = "Save Edit";
    var myModalEl = document.getElementById('contactModal'); 
    var myModal = bootstrap.Modal.getOrCreateInstance(myModalEl);
    myModal.show();
}
searchInput.addEventListener('input', function () {
    var searchValue = searchInput.value.toLowerCase();
    var box = '';

    for (var i = 0; i < contactsUsAll.length; i++) {
        
        if (contactsUsAll[i].name.toLowerCase().includes(searchValue) ||
            contactsUsAll[i].phone.toLowerCase().includes(searchValue) ||
            contactsUsAll[i].email.toLowerCase().includes(searchValue)) {

            box += `
            <div class="col-md-6">
                <div class="card contact-card border-0 shadow-sm rounded-4 p-3 position-relative">
                    <!-- Card Header: Avatar & Name -->
                    <div class="d-flex align-items-center gap-3 mb-3">
                        <div class="position-relative">
                            <div class="avatar-circle bg-teal text-white fw-bold d-flex align-items-center justify-content-center">
                                ME
                            </div>
                            <!-- Badges on Avatar -->
                            ${contactsUsAll[i].isFavorite ? `
                            <span class="badge-icon bg-warning text-white position-absolute top-0 end-0 rounded-circle">
                                <i class="fa-solid fa-star"></i>
                            </span>` : ``}
                            ${contactsUsAll[i].isEmergency ? `
                            <span class="badge-icon bg-danger text-white position-absolute bottom-0 end-0 rounded-circle">
                                <i class="fa-solid fa-heart"></i>
                            </span>` : ``}
                        </div>
                        <div>
                            <h3 class="h6 fw-bold mb-1">${contactsUsAll[i].name}</h3>
                            <div class="text-muted small d-flex align-items-center gap-2">
                                <i class="fa-solid fa-phone text-primary"></i>
                                <span>${contactsUsAll[i].phone}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Contact Details -->
                    <div class="contact-details small text-muted mb-3 d-flex flex-column gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <i class="fa-solid fa-envelope text-purple"></i>
                            <span>${contactsUsAll[i].email}</span>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <i class="fa-solid fa-location-dot text-success"></i>
                            <span> ${contactsUsAll[i].address} </span>
                        </div>
                    </div>

                    <!-- Group Tags -->
                    <div class="d-flex gap-2 mb-3">
                        <span class="badge bg-primary-subtle text-primary rounded-pill px-3 py-1">${contactsUsAll[i].group}</span>
                        ${contactsUsAll[i].isEmergency ? `
                            <span class="badge bg-danger-subtle text-danger rounded-pill px-3 py-1">
                                <i class="fa-solid fa-heart me-1"></i>Emergency
                            </span>
                        ` : ''}
                    </div>

                    <hr class="my-2 text-light">

                    <!-- Action Buttons Bar -->
                    <div class="d-flex align-items-center justify-content-between pt-2">
                        <div class="d-flex gap-2">
                            <a href="tel:${contactsUsAll[i].phone}" class="btn btn-action btn-light-success text-success rounded-circle" title="Call">
                                <i class="fa-solid fa-phone"></i>
                            </a>
                            <a href="mailto:${contactsUsAll[i].email}" class="btn btn-action btn-light-purple text-purple rounded-circle" title="Email">
                                <i class="fa-solid fa-envelope"></i>
                            </a>
                        </div>
                        <div class="d-flex gap-2">
                            <button onclick="toggleFavorite(${i})" class="btn btn-action btn-light ${contactsUsAll[i].isFavorite ? 'text-warning' : 'text-secondary'} rounded-circle" title="Toggle Favorite">
                                <i class="fa-solid fa-star"></i>
                            </button>
                            <button onclick="toggleEmergency(${i})" class="btn btn-action btn-light ${contactsUsAll[i].isEmergency ? 'text-danger' : 'text-secondary'} rounded-circle" title="Toggle Emergency">
                                <i class="fa-solid fa-heart"></i>
                            </button>
                            <button class="btn btn-action btn-light text-secondary rounded-circle" title="Edit">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button onclick="deleteItem(${i})" class="btn btn-action btn-light text-secondary rounded-circle" title="Delete">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            `;
        }
    }
        contactsContainer.innerHTML = box;
});