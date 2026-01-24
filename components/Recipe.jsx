import ReactMarkdown from "react-markdown"


export default function Recipe(props){
   return( <>

    
{props.recipieShown? 

    <section className="suggested-recipe-container">

        <h2>Chef Claude Recommends</h2>

        <ReactMarkdown>{props.data}</ReactMarkdown>

    

    </section>



        :null}

        </>


   )


}