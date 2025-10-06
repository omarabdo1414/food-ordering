import { ProductWithRelations } from "@/types/product";
import MenuItem from "./menuItem";

function Menu({ items }: { items: ProductWithRelations[] }) {

    return items.length > 0 ? (
        <ul className='grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 lg:gap-8 w-[90%] mx-auto mb-10'>
            {items.map((item) => {
                return (
                    <MenuItem key={item.id} item={item} />
                );
            })}
        </ul>
    ) : (
    <p className="text-accent text-center">No Products Found</p>
    );
}

export default Menu;