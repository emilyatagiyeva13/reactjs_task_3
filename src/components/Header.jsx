import { Component } from 'react'
import "../assets/css/header.css";


export class Header extends Component {
    render() {
        return (
            <div className='Header'>
                <div className="Original">
                    <img src={this.props.image} style={{width:"100px"}}></img>
                    <div className="blog">
                        <h5>Original Products</h5>
                        <p>Vestibulum ante ipsum primis in faucibus.</p>
                    </div>
                </div>
            </div>



        )
    }
}

export default Header