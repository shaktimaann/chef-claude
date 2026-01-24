import React from "react"
import Form from "./Form"
import IngredientsList from "./IngredientsList"
import Recipe from "./Recipe"
import { getRecipeFromMistral } from "./ai"


export default function Main(props){

    console.log(import.meta.env);


    const [currentIngredients,setCurrentIngredients] = React.useState([])
    const [recipeShown, setRecipeShown] = React.useState(false)
    const [aiRecipe,setAiRecipe] = React.useState("")
    


    const render_ingredients = currentIngredients.map((ingredient)=>(
<li key={ingredient}>
    {ingredient}
</li>




    ))

    function submit(event){
        event.preventDefault()
        const formData = new FormData (event.currentTarget)
        const newIngredient = formData.get("ingredient")
        setCurrentIngredients((prevIngredients)=>([...prevIngredients,newIngredient]))
        

    }


    async function toggleRecipeShown(){
        console.log("here")
        setRecipeShown((prevValue)=>(!prevValue))
        const recipe = await getRecipeFromMistral(currentIngredients)
        setAiRecipe(recipe)

    }


    return(

        
        <main className="app-container">
            

            <Form submit = {submit}/>
            <IngredientsList renderIngredients = {render_ingredients} currentingredients = {currentIngredients} toggleRecipeShown = {toggleRecipeShown}/>
            {<Recipe recipieShown = {recipeShown} data={aiRecipe}/>}



 

    </main>

    )

}