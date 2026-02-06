import { useDispatch } from "react-redux";
import { removePerson } from "../../features/birthday/birthdaySlice";
import styles from './Person.module.css';

const Person = ({ person }) => {
    const dispatch = useDispatch();

    const handleRemovePerson = () => {
        dispatch(removePerson(person.id));
    };

    return (
        <article className={styles.person}>
            <img src={person.image} alt={person.name} />
            <div>
                <h4>{person.name}</h4>
                <p>{person.age} years</p>
                <button onClick={handleRemovePerson}>Remove</button>
            </div>
        </article>
    )
};

export default Person;