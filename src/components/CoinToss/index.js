import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    isHeads: true, //Let Initially heads image should be shown ok na bhargav
    total: 0,
    heads: 0,
    tails: 0,
  }

  onTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)

    if (tossResult === 0) {
      this.setState(prevState => ({
        isHeads: true,
        heads: prevState.heads + 1,
        total: prevState.total + 1,
      }))
    } else {
      this.setState(prevState => ({
        isHeads: false,
        tails: prevState.tails + 1,
        total: prevState.total + 1,
      }))
    }
  }

  render() {
    const {isHeads, total, heads, tails} = this.state
    const imgUrl = isHeads
      ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

    return (
      <div className="app-container">
        <div className="coin-toss-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="description">Heads (or) Tails</p>
          <div>
            <img src={imgUrl} alt="toss result" className="coin-image" />
          </div>

          <button
            type="button"
            className="toss-button"
            onClick={this.onTossCoin}
          >
            Toss Coin
          </button>
          <div className="result-container">
            <p className="result">Total: {total}</p>
            <p className="result">Heads: {heads}</p>
            <p className="result">Tails: {tails}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss


//See Live output and toss the coin here :- https://cbrcointoos001.ccbp.tech