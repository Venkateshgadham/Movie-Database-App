import React from 'react'
import './index.css'

class Pagination extends React.Component {
  state = {
    pageNo: 1,
  }

  changePage = newPage => {
    const {apiCallback} = this.props
    this.setState({pageNo: newPage}, () => apiCallback(newPage))
  }

  onNextPage = () => {
    const {totalPages} = this.props
    const {pageNo} = this.state

    if (pageNo < totalPages) {
      this.changePage(pageNo + 1)
    }
  }

  onPrevPage = () => {
    const {pageNo} = this.state

    if (pageNo > 1) {
      this.changePage(pageNo - 1)
    }
  }

  render() {
    const {pageNo} = this.state

    return (
      <div className="mb-3 d-flex justify-content-center align-items-center">
        <button type="button" className="control-btn" onClick={this.onPrevPage}>
          Prev
        </button>
        <p className="page-no">{pageNo}</p>
        <button type="button" className="control-btn" onClick={this.onNextPage}>
          Next
        </button>
      </div>
    )
  }
}

export default Pagination
