export default function Main(props){

    let ingredients = ["Chicken","oregano","tomatoes"]
    const render_ingredients = ingredients.map((ingredient)=>(
<li key={ingredient}>
    {ingredient}
</li>
    ))


    function submit(event){
        event.preventDefault()
        const formData = new FormData (event.currentTarget)
        const newIngredient = formData.get("ingredient")
        ingredients.push(newIngredient)
        console.log(newIngredient)
        

    }

    return(
        <main>

    <form className="add-ingredient-form" onSubmit={submit}>

        <input 
        type="text"
        placeholder="e.g oregano"
        aria-label="add-ingredient"
        name="ingredient"/>
        <button>+ Add Ingredient</button>

 

    </form>

           <ul>
            {render_ingredients}
        </ul>

    </main>

    )

}