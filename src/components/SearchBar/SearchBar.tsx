import css from './SearchBar.module.css';
import toast from 'react-hot-toast';

interface SearchBarProps {
  readonly onSubmit: (query: string) => void;
}

function SearchBar({ onSubmit }: SearchBarProps) {
  function handlerSubmit(formData: FormData): void {
    const query = formData.get('query') as string;

    if (query.trim() === '') {
      toast.error('Please enter your search query.', {
        duration: 2000,
        position: 'top-center',
      });
      return;
    }

    onSubmit(query.trim());
  }

  return (
    <header className={css.header}>
      <div className={css.container}>
        <a
          className={css.link}
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by TMDB
        </a>
        <form className={css.form} action={handlerSubmit}>
          <input
            className={css.input}
            type="text"
            name="query"
            autoComplete="off"
            placeholder="Search movies..."
            autoFocus
          />
          <button className={css.button} type="submit">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}

export default SearchBar;