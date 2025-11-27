export default function RatingList ({ratings}){
return(
    <div>
        <h2>Ratings</h2>
        {ratings?.map((r,i)=>(
            <div key={i} style={{marginBottom:"10px"}}>
                <strong>{r.rating}</strong>
                <p>{r.comment}</p>
            </div>
        ))}
    </div>
)
}