export default function RatingsOverview({ rating, count }) {
    return(
        <div>
            <h3>{rating}/5</h3>
            <p>{count} ratings</p>
        </div>
    )
}
