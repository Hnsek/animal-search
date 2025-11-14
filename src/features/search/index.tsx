import { useSearch } from "@tanstack/react-router";
import { SearchHeader } from "./components/header"

type Query = {
  q: string
}

export default () => {
    const query : string = useSearch({
        from:"/search",
        select:(search : Query) => search.q
    });

    return <div>
        <SearchHeader query={query}/>
    </div>
    }