console.log("JavaScript is running")

const foodItemArea = document.querySelector('#foodItemArea')
const searchInput = document.querySelector('input')
const searchButton = document.querySelector('button')

const htmlConceptForRecipe = `<div id="recipeName">
             <div id="recipeImage">
                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvlA6b1f4mxsHxEr9HIVx7X85qkjfjHtEpg&s" alt="">
             </div>
                 <div>
                     <h1 style="margin-bottom: 10px;">Title of Recipe</h1>
                     <p>Description</p>
                 </div>
         </div>`

function myRecipesApiCall(foodName) {
    const myForkifyApiForAllrecipes = fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${foodName}`)

    foodItemArea.innerHTML = `<h1>loading...</h1>`

    myForkifyApiForAllrecipes
        .then((result) => {
            return result.json()
        })
        .then(function (result) {
            // console.log(result, "=====> Result")
            const { data } = result
            const { recipes } = data
            console.log(recipes)

            const myHTML = recipes.map((recipe) => {
                return `<div class="recipeName" id=${recipe.id} onclick="singleRecipeApi(this)">
             <div id="recipeImage">
                 <img src=${recipe.image_url} alt="">
             </div>
                 <div>
                     <h1 style="margin-bottom: 10px;">${recipe.title}</h1>
                     <p>${recipe.publisher}</p>
                 </div>
         </div>`
            })

            console.log(myHTML.join(''), '===>> myHTML')

            foodItemArea.innerHTML = myHTML.join('')
        })
        .catch(function (error) {
            console.log(error, "===> error")
        });
}


searchButton.addEventListener('click', () => {
    myRecipesApiCall(searchInput.value)
})


function singleRecipeApi(element) {
    console.log(element, '---->> element')
    console.log(element.id, '---->> element.id')

    fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${element.id}`)
        .then((result) => {
            return result.json()
        })
        .then((result) => {
            console.log(result)

            const {recipe} = result.data
            const {image_url, title, ingredients} = recipe

            const myLi =
                ingredients.map((ingredient) => {
                    return `<li>${ingredient.description}</li>`
                })

                console.log(myLi)
    

            const recipeDetail = document.querySelector('#recipeDetail')

            recipeDetail.innerHTML = `<div class="imgDetail">
             <img src=${image_url}>
         </div>
         <h1>${title}</h1>
         <ul>
            ${myLi.join('')}
         </ul>`

        })
        .catch((err) => {
            console.log(err)
        })
}
