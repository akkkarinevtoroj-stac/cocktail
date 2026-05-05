document.addEventListener("DOMContentLoaded", async (e) => {
    document.querySelector(".form-control").addEventListener("keyup", async (e) => {

        document.querySelector(".row").innerHTML = ``

        let inp = document.querySelector(".form-control").value.trim()

        let requests = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inp}`)
        let response = await requests.json()

        response.drinks.forEach((drink) => {
            let div = document.createElement("div")
            div.classList.add("col-3", "mt-2")

            div.innerHTML = `
                <div class="card" style="width: 18rem;">
                    <img src="${drink.strDrinkThumb}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${drink.strDrink}</h5>
                    </div>
                </div>
            `

            document.querySelector(".row").append(div)
        })
    })
})
