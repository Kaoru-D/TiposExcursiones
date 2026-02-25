import Tour from './Tour';

const Tours = ({tours, removeTour}) => {

  return (
    <section>
        <div className='title'>
            <h2>Nuestras Excursiones</h2>
            <div className="title-underline"></div>
        </div>
        <div className='tours'>
            {tours.map((tour)=>{
                console.log(tours)
                return <Tour key={tour.id}{...tour} removeTour={removeTour}/>;
            })}
        </div>
    </section>
  )
}

export default Tours;