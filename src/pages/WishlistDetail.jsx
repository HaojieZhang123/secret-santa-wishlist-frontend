import { useParams } from 'react-router-dom';

const WishlistDetail = () => {
    const { id } = useParams();

    return (
        <div>
            <h1>Wishlist Detail</h1>
            <p>Displaying details for wishlist ID: <code>{id}</code></p>
            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Gift List Placeholder</h5>
                    <p className="card-text">List of gifts will be rendered here.</p>
                </div>
            </div>
        </div>
    );
};

export default WishlistDetail;
