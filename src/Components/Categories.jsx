import { NavLink } from "react-router";




const Categories = ({category}) => {



  return (
    <div className="grid grid-cols-1 gap-3 mt-5 px-13">

      {
        category.map(cat=><NavLink to={`/category/${cat.id}`} key={cat.id} className=" rounded py-2 px-8  text-dark-4 text-xl">{cat.name}</NavLink>)
      }
      
      
    </div>
  );
};

export default Categories;
