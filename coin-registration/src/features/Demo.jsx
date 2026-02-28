import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { increment, decrement } from '../store/slices/counterSlice';

function fetchTodo() {
  return axios.get('https://jsonplaceholder.typicode.com/todos/1').then(res => res.data);
}

export default function Demo() {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  const { data, isLoading, error } = useQuery(['todo', 1], fetchTodo);

  return (
    <div style={{border:'1px solid #ddd', padding:16, borderRadius:8}}>
      <h2>Demo: Redux + React Query</h2>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button onClick={() => dispatch(decrement())}>-</button>
        <strong>Count: {count}</strong>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>

      <div style={{marginTop:12}}>
        <h3>Remote data (todo #1)</h3>
        {isLoading && <div>Loading...</div>}
        {error && <div style={{color:'red'}}>Error loading data</div>}
        {data && (
          <pre style={{background:'#f6f6f6', padding:8}}>{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
