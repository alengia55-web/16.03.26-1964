import { Route, Switch } from "wouter";
import Index from "./pages/index";
import { Provider } from "./components/provider";
import { LangProvider } from "./i18n/context";
import type { Lang } from "./i18n/translations";

function LangIndex({ lang }: { lang: Lang }) {
	return (
		<LangProvider lang={lang}>
			<Index />
		</LangProvider>
	);
}

function App() {
	return (
		<Provider>
			<Switch>
				<Route path="/el">{() => <LangIndex lang="el" />}</Route>
				<Route path="/fr">{() => <LangIndex lang="fr" />}</Route>
				<Route path="/es">{() => <LangIndex lang="es" />}</Route>
				<Route path="/de">{() => <LangIndex lang="de" />}</Route>
				<Route path="/">{() => <LangIndex lang="en" />}</Route>
			</Switch>
		</Provider>
	);
}

export default App;
