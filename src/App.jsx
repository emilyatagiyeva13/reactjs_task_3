import { Component } from 'react';
import Header from './components/Header'
import Card from './components/Card'
import "./assets/css/style.css"
import {data} from "./assets/js/data";
import Photo from "./img/1.png";
import Photo2 from "./img/2.png"
import Photo3 from "./img/3.png"
// import { headData } from './assets/js/data';


export class App extends Component {
    render() {
        return (
            <>

                <div className="section container mt-5">
                    <div className='header'>
                        <Header image={Photo}  />
                        <Header image={Photo2}  />
                        <Header image={Photo3}  />
                        {/* {headData.map(item=>(<Header header={item.header}/>))} */}
                    </div>
                    <div className="Cards row g-5">
                        {data.map(item=>(<Card title={item.title} image={item.image} price={item.price} count={item.rating.count} rate={item.rating.rate} disprice={item.disprice} description={item.description} category={item.category} />))}
                    </div>
                </div>

            </>

        )
    }
}

export default App;