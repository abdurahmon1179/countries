let elSelect = document.querySelector(".js-select")
let elWrapper = document.querySelector(".js-ul")


function selectCountryName(arr, list) {
    arr.forEach(element => {
        let jsOption = document.createElement("option");
        jsOption.value = element.name
        jsOption.textContent = element.name

        list.appendChild(jsOption)
    });
}

selectCountryName(countries, elSelect)




function cardWrapper(arr, list) {
    arr.forEach(item => {
        let createdLi = document.createElement("li")
        createdLi.className = 'w-[264px] bg-white shadow-sm rounded-[5px] overflow-hidden'

        createdLi.innerHTML = `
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


            <div class="flex items-center justify-between px-[24px] py-3 ">
                
                <button 
                    class="cursor-pointer flex items-center gap-2 text-gray-700 hover:text-red-600 transition">
                    <i class="bi bi-heart-fill text-[18px]"></i>
                    <span class="text-[14px] font-semibold">Like</span>
                </button>

                <button 
                    class="cursor-pointer flex items-center gap-2 text-gray-700 hover:text-blue-600 transition">
                    <i class="bi bi-bookmark-fill text-[18px]"></i>
                    <span class="text-[14px] font-semibold">Save</span>
                </button>

            </div>
        `

        list.appendChild(createdLi)
    })
}


cardWrapper(countries, elWrapper)