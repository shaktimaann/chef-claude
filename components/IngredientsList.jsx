export default function IngredientList(props){
    return(
        <>
       {props.currentingredients.length>0 ? <section>

        <h1>Ingredients on hand:</h1>
        <ul className="ingredients-list">
            {props.renderIngredients}
        </ul>


        {props.currentingredients.length >3 ?
         <div className="get-recipe-container">
            <div>
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
            </div>
                <button onClick={props.toggleRecipeShown}>Get a recipe</button>
        </div> : null} 


    </section>:null}
    </>
        )

}