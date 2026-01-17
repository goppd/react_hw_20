import { useSelector } from 'react-redux'
import styles from './styles.module.css'

function UserList() {
  const users = useSelector((state) => state.user.users)

  return (
    <div className={styles.wrapper}>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id} className={styles.userItem}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserList
