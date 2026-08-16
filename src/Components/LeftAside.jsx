import { Suspense, use } from "react";
import Categories from "./Categories";

const categoryPromise=fetch("/categories.json").then((res)=>res.json())

const LeftAside = () => {

    const category=use(categoryPromise)
    return (
        <div>

            <h1 className="text-dark-2 font-semibold text-xl">All Category</h1>
            
            <Suspense fallback={<h1>Loading...</h1>}>
                <Categories category={category}></Categories>
            </Suspense>
            
            
        </div>
    );
};

export default LeftAside;