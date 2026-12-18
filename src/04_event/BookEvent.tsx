<<<<<<< HEAD
function BookEvent({ bookType, orderHandling }:
  {
    bookType: {
      name: string;
      price: number;
    }
    orderHandling: () => void;
  }
) {
  return (
    <>
      <span>{bookType.name}={bookType.price} </span>
      <a href="#" onClick={orderHandling}>구매</a>
    </>
  )
}

=======
function BookEvent({ bookType, orderHandling }:
  {
    bookType: {
      name: string;
      price: number;
    }
    orderHandling: () => void;
  }
) {
  return (
    <>
      <span>{bookType.name}={bookType.price} </span>
      <a href="#" onClick={orderHandling}>구매</a>
    </>
  )
}

>>>>>>> af42582ca47e3cc0959f8e973bb4d20c04d32ef8
export default BookEvent;