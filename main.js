let elCountryList = document.querySelector(".mt-10")
let countySelect = document.querySelector(".country-select")

function renderSelectOptions(arr, list){
    let countryResult = arr.reduce((prevValue, item) => {
        if(!prevValue.includes(item.region)){
            prevValue.push(item.region)
        }
        return prevValue
    },[])
countryResult.forEach(item => {
    let elOption = document.createElement('option')
    elOption.text = item
    elOption.value = item.toLowerCase()
    list.appendChild(elOption)
})
}

renderSelectOptions(countries, countySelect )


function renderCountryList(arr, list){
    arr.forEach(item => {
        let elItem = document.createElement('li')
        elItem.className = "w-[300px] rounded-md bg-slate-400 overflow-hidden"
        elItem.innerHTML = `<img class="w-[200] h-[300]" src="${item.img}" alt="${item.name}" width="300" height="200">
                        <div class="p-5">
                            <p>Country: ${item.name}</p>
                            <p>Capital: ${item.capital}</p>
                            <p>Population: ${item.population}</p>
                            <p>region: ${item.region}</p>
                            <div class="p-2 flex justify-between">
                            <buuton><i class="fi fi-rr-heart"></i></buuton>
                            <buuton><i class="fi fi-rr-bookmark"></i></buuton>
                            <buuton><i class="fi fi-sr-multiple"></i></buuton>
                            <buuton><i class="fi fi-rr-calendar-day"></i></buuton>
                            </div>
                        </div>`
        list.appendChild(elItem)
    })
}


renderCountryList(countries, elCountryList)