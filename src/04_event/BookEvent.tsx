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

export default BookEvent;