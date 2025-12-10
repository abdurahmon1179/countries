let elSelect = document.querySelector(".js-select")
let elWrapper = document.querySelector(".js-ul")
let elInput = document.querySelector(".js-input")
let elLikeBtn = document.querySelector("js-btn-like")
let elSaveList = document.querySelector(".js-save-list")
let elLikeList = document.querySelector(".js-like-list")
const modal = document.querySelector('.js-modal');
const modalBg = document.querySelector('.js-modal-bg');
const modalContent = document.querySelector(".js-modal-content")


localStorage.setItem("countries", JSON.stringify(countries));



function selectCountryName(arr, list) {
    let regions = [];

    arr.forEach(element => {
        if (!regions.includes(element.region)) {
            regions.push(element.region);

            let jsOption = document.createElement("option");
            jsOption.value = element.region;
            jsOption.textContent = element.region;

            list.appendChild(jsOption);
        }
    });
}

selectCountryName(countries, elSelect);





function cardWrapper(arr, list) {
    elWrapper.innerHTML = null;
    arr.forEach(item => {
        let createdLi = document.createElement("li");
        createdLi.className = 'relative w-[264px] bg-white shadow-sm rounded-[5px] overflow-hidden';

        createdLi.innerHTML = `
            
            <button 
                onclick="openMoreMenu(${item.id})"
                class="absolute cursor-pointer top-3 right-3 text-gray-700 hover:text-black transition">
                <i class="bi bi-three-dots-vertical text-[20px]"></i>
            </button>

            <img src="${item.img}" class="h-[160px] w-full object-cover" alt="">

            <div class="pt-[24px] pl-[24px]">
                <p class="text-[#111517] text-[18px] font-extrabold mb-[16px]">${item.name}</p>

                <span class="flex items-center gap-[5px] mb-[8px]">
                    <b>Population:</b>
                    <p>${item.population}</p>
                </span>

                <span class="flex items-center gap-[5px] mb-[8px]">
                    <b>Region:</b>
                    <p>${item.region}</p>
                </span>

                <span class="flex items-center gap-[5px] mb-[16px]">
                    <b>Capital:</b>
                    <p>${item.capital}</p>
                </span>
            </div>

            <div class="flex justify-between px-[24px] py-3 gap-2">

                <button 
                    onclick="toggleAction(${item.id}, 'like')"
                    class="${item.active ? "text-red-600" : "text-gray-700"} cursor-pointer hover:text-red-600 transition">
                    <i class="bi bi-heart-fill text-[18px]"></i>
                </button>

                <button 
                    onclick="toggleAction(${item.id}, 'save')"
                    class="${item.saved ? "text-blue-600" : "text-gray-700"} cursor-pointer hover:text-blue-600 transition">
                    <i class="bi bi-bookmark-fill text-[18px]"></i>
                </button>

                <button 
                    onclick="updateCard(${item.id})"
                    class="text-gray-700 cursor-pointer hover:text-yellow-500 transition">
                    <i class="bi bi-pencil-fill text-[18px]"></i>
                </button>

                <button 
                    onclick="deleteCard(${item.id})"
                    class="text-gray-700 cursor-pointer hover:text-red-600 transition">
                    <i class="bi bi-trash-fill text-[18px]"></i>
                </button>

            </div>
        `;

        list.appendChild(createdLi);
    });
}





cardWrapper(countries, elWrapper)




elSelect.addEventListener("change", (e) => {
    let selectValue = e.target.value;

    let filteredCountries = countries.filter(item =>
        item.region.toLowerCase() === selectValue.toLowerCase()
    );


    cardWrapper(filteredCountries, elWrapper);
});





elInput.addEventListener("input", (e) => {
    let inputValue = e.target.value.toLowerCase();

    let filteredSearch = countries.filter(item =>
        item.name.toLowerCase().includes(inputValue)
    );


    cardWrapper(filteredSearch, elWrapper);
});



function toggleAction(id, type) {
    let item = countries.find(el => el.id == id);

    if (type === "like") {
        item.active = !item.active;
    }

    if (type === "save") {
        item.saved = !item.saved;
    }
    localStorage.setItem("countries", JSON.stringify(countries));
    cardWrapper(countries, elWrapper);
}



elSaveList.addEventListener("click", () => {
    let savedItems = countries.filter(item => item.saved === true);

    cardWrapper(savedItems, elWrapper);
});




elLikeList.addEventListener("click", () => {
    let likedItems = countries.filter(item => item.active === true);

    cardWrapper(likedItems, elWrapper);
});




function openModal() {
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

modalBg.addEventListener('click', () => {
    closeModal();
});



let deleteId = null;

function deleteCard(id) {
    deleteId = id;

    openModal();
    modalContent.innerHTML = `
        <h1 class="text-[24px] text-center pt-[50px]">Cardni o'chirib yubormoqchimisiz?</h1>
        <div class="flex justify-center gap-4 mt-4">
            <button onclick="deleteCountry()" class="cursor-pointer px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg ">
                Ha
            </button>
            <button onclick="closeModal()" class="cursor-pointer px-4 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow ">
                Yo'q
            </button>
        </div>
    `;
}

function deleteCountry() {
    if (deleteId !== null) {
        const index = countries.findIndex(item => item.id === deleteId);
        if (index !== -1) {
            countries.splice(index, 1);
            localStorage.setItem("countries", JSON.stringify(countries));
            cardWrapper(countries, elWrapper);
        }
        closeModal();
        deleteId = null;
    }
}






function createCard() {
    openModal();
    modalContent.innerHTML = `
        <div>
          <h2 class="text-[24px] font-extrabold mb-4 text-center">Yangi Davlat Qo'shish</h2>
    
         <form class="flex flex-col gap-3">
            <input type="text" placeholder="Davlat nomi" required class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-name">
            <input type="number" placeholder="Aholisi (raqamda)" class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-population">
            <input type="text" placeholder="Poytaxt" class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-capital">
            <input type="text" placeholder="Region/Qit'a" class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-region">
        
            <div class="flex justify-end gap-3 mt-4">
            <button type="button" onclick="closeModal()" class="cursor-pointer px-5 py-2 bg-gray-300 text-gray-800 font-semibold rounded-md hover:bg-gray-400 transition">Bekor qilish</button>
            <button type="button" class="cursor-pointer px-5 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition js-add-country">Qo'shish</button>
            </div>
         </form>
        </div>
    `;

    const addBtn = modalContent.querySelector('.js-add-country');
    addBtn.addEventListener('click', () => {
        const name = modalContent.querySelector('.js-country-name').value;
        const population = modalContent.querySelector('.js-country-population').value || "Unknown";
        const capital = modalContent.querySelector('.js-country-capital').value || "Unknown";
        const region = modalContent.querySelector('.js-country-region').value || "Unknown";

        let letter = name[0].toUpperCase() + name.slice(1);


        

        const newCountry = {
            id: countries.length + 1,
            name:   name,
            population: population,
            capital: capital,
            region: region,
            img: `https://flagdownload.com/wp-content/uploads/Flag_of_${letter}_Flat_Round-128x128.png`,
            active: false,
            saved: false
        };

        countries.push(newCountry);
        localStorage.setItem("countries", JSON.stringify(countries));
        cardWrapper(countries, elWrapper);
        closeModal();
    });
}




function updateCard(id) {
    let findedEditCard = countries.find(item => item.id == id);
    openModal();

    modalContent.innerHTML = `
        <div>
            <h2 class="text-[24px] font-extrabold mb-4 text-center">Davlatni Tahrirlash</h2>
    
            <form class="flex flex-col gap-3">
                <input type="text" required class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-name" placeholder="Davlat nomi">
                <input type="text" placeholder="Aholisi (raqamda)" class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-population">
                <input type="text" placeholder="Poytaxt" class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-capital">
                <input type="text" placeholder="Region/Qit'a" class="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500 js-country-region">
                
                <div class="flex justify-end gap-3 mt-4">
                    <button type="button" onclick="closeModal()" class="cursor-pointer px-5 py-2 bg-gray-300 text-gray-800 font-semibold rounded-md hover:bg-gray-400 transition">Bekor qilish</button>
                    <button type="button" class="cursor-pointer px-5 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition js-save-edit">Saqlash</button>
                </div>
            </form>
        </div>
    `;

    
    const nameInput = modalContent.querySelector('.js-country-name');
    const populationInput = modalContent.querySelector('.js-country-population');
    const capitalInput = modalContent.querySelector('.js-country-capital');
    const regionInput = modalContent.querySelector('.js-country-region');
    const saveBtn = modalContent.querySelector('.js-save-edit');

    nameInput.value = findedEditCard.name;
    populationInput.value = findedEditCard.population;
    capitalInput.value = findedEditCard.capital;
    regionInput.value = findedEditCard.region;

    
    saveBtn.addEventListener('click', () => {
        
        const name = nameInput.value.trim();
        const population = populationInput.value.trim();
        const capital = capitalInput.value.trim();
        const region = regionInput.value.trim();

        
        findedEditCard.name = name;
        findedEditCard.population = population || "Unknown";
        findedEditCard.capital = capital || "Unknown";
        findedEditCard.region = region || "Unknown";

        let letter = name[0].toUpperCase() + name.slice(1);
        
        findedEditCard.img = `https://flagdownload.com/wp-content/uploads/Flag_of_${letter}_Flat_Round-128x128.png`;

        localStorage.setItem("countries", JSON.stringify(countries));
        cardWrapper(countries, elWrapper);
        closeModal();
    });
}



function openMoreMenu(){
    openModal()
    modalContent.innerHTML = `<p>More ...<p/>`
}