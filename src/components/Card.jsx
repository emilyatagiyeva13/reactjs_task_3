import { Component } from 'react'
import picture from "../img/picture.webp"
import "../assets/css/card.css"


export class Card extends Component {
    render() {
        const { title, price, count, image, rate , disprice , description , category } = this.props;
        return (
            <div className="col-12 col-sm-6 col-md-4">
                <div className="card">
                    <img src={image} className="card-img-top" alt="..." style={{width:"400px",height:"200px"}} />
                    <div className="card-body">
                        <div className="img-head">
                            <div className="img-price">50%</div>
                            <i className="fa-regular fa-heart"></i>
                        </div>
                        <div className="header-card">
                            <div className="stars">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <div className="num">
                                <b>{rate}</b>
                                <span>({`${count===0?count+20:count-20}`})</span>
                            </div>
                        </div>
                        <p className="card-text">{`${title.length>7?title.slice(0,35):title}`}</p>
                        <p className='description'>{`${description.length>7?description.slice(0,40):description}`}...</p>
                        <p className='category'>Category : <span className='category-name'>{category}</span></p>
                        <p className="price">
                            <span className='pd'>$ {price}</span>
                            <span className="pu">$ {disprice}</span>
                        </p>
                        <a href="#" className={`${count===0?"btn btn-danger":"btn btn-success"}`}>{count===0?"OUT OF STOCK":"ADD TO STOCK!"}</a>
                    </div>
                </div>
            </div>

        )
    }
}

export default Card;