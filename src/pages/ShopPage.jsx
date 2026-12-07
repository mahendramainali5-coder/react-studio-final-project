import TechCartApp from "../projects/shop/TechCartApp";

function ShopPage({ notify }) {
  return (
    <div className="page-enter">
      <TechCartApp notify={notify} />
    </div>
  );
}

export default ShopPage;
