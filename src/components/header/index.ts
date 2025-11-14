import { HeaderActions,HeaderContainer, HeaderTitle, HeaderUser, type HeaderContainerProps, type HeaderActionsProps, HeaderTitleContainer} from "./component"

interface HeaderType extends React.FC<HeaderContainerProps> {
  Actions: typeof HeaderActions;
  Title:   typeof HeaderTitle;
  User:    typeof HeaderUser;
  TitleContainer: typeof HeaderTitleContainer
}

const Header = HeaderContainer as HeaderType

Header.Actions = HeaderActions;
Header.Title = HeaderTitle;
Header.User = HeaderUser;
Header.TitleContainer = HeaderTitleContainer

export default Header;
export { HeaderActions,HeaderTitle, HeaderUser, type HeaderContainerProps, type HeaderActionsProps, HeaderTitleContainer};