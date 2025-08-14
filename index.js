import "react-native-reanimated";         // precisa vir antes de qualquer navegação
import "react-native-gesture-handler";    // seguro importar no entry também

import { registerRootComponent } from "expo";
import App from "./App";
registerRootComponent(App);
