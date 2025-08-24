import React from 'react'
import {bindActionCreators} from 'redux';
import {useDispatch, useSelector} from 'react-redux';
import {actionCreators} from '../state/index';

function Shop() {
  const dispatch = useDispatch()
  const balance = useSelector((state) => state.amount);
  const {depositMoney,withdrawMoney} = bindActionCreators(actionCreators,dispatch);
  return (
   // <div className='container mt-5'>
   //     <h1>Deposit / Withdraw Money</h1>
   //     <button className="btn btn-primary mx-2" onClick={()=> {dispatch(actionCreators.withdrawMoney(100))}}>-</button>
   //     Your Bank Balance
   //     <button className="btn btn-primary mx-2" onClick={()=> {dispatch(actionCreators.depositMoney(100))}}>+</button>
   // </div>
    <div className='container mt-5'>
        <h1>Deposit / Withdraw Money</h1>
        <button className="btn btn-primary mx-2" onClick={()=> {withdrawMoney(100)}}>-</button>
        Your Bank Balance {balance}
        <button className="btn btn-primary mx-2" onClick={()=> {depositMoney(100)}}>+</button>
    </div>
  )
}

export default Shop