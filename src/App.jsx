import React, { useState } from 'react';
import { Input, List, Button, Checkbox, Typography, Space } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const { Title } = Typography;

const App = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  // БАГ №1: Разрешает пустые задачи
  const addTodo = () => {
    setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue('');
  };

  // БАГ №2: Удаление последней задачи не работает
  const deleteTodo = (id) => {
    if (todos.length === 1) return;
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // БАГ №3: Счётчик c ошибкой
  const FAKE_ACTIVE_COUNT = todos.filter(todos => todos.completed).length || 0;

  // БАГ №4: Фильтрация выполненных задач не работает

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <Title level={2} style={{ textAlign: 'center' }}>Todo List</Title>
      
      <Space.Compact style={{ width: '100%' }}>
        {/* БАГ №5: Enter не работает */}
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          // onPressEnter={addTodo}
          placeholder="Что нужно сделать?"
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={addTodo}>
          Добавить
        </Button>
      </Space.Compact>

      <div style={{ marginTop: 20 }}>
        <List
          bordered
          locale={{ emptyText: 'Список задач пуст' }}
          dataSource={filteredTodos}
          renderItem={(todo) => (
            <List.Item
              key={todo.id}
              actions={[
                <Button
                  type="text"
                  icon={<DeleteOutlined />}
                  onClick={() => deleteTodo(todo.id)}
                  danger
                />
              ]}
            >
              <Checkbox
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
              />
              <span
                style={{
                  marginLeft: 10,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                }}
              >
                {todo.text || 'empty'}
              </span>
            </List.Item>
          )}
        />
      </div>

      {/* Счётчик */}
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <strong>{FAKE_ACTIVE_COUNT} задач осталось</strong>
      </div>

      {/* Фильтры */}
      <div style={{ marginTop: 12, textAlign: 'center' }}>
        <Space>
          <Button
            type={filter === 'all' ? 'primary' : 'default'}
            size="small"
            onClick={() => setFilter('all')}
          >
            Все
          </Button>
          <Button
            type={filter === 'active' ? 'primary' : 'default'}
            size="small"
            onClick={() => setFilter('active')}
          >
            Активные
          </Button>
          <Button
            type={filter === 'completed' ? 'primary' : 'default'}
            size="small"
            onClick={() => setFilter('completed')}
          >
            Выполненные
          </Button>
        </Space>
      </div>
    </div>
  );
};

export default App;