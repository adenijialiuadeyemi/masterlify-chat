import { Navigate, Route, Routes } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import ChatPage from "./pages/ChatPage"
import { Toaster } from "react-hot-toast"
import { authClient } from "./lib/auth-client"
import ProtectedRoutes from "./components/layout/ProtectedRoutes"
import { useEffect } from "react"
import { io } from "socket.io-client"
import { useSocketStore } from "./store/useSocketStore"
import { API_URL } from "./lib/config"

const App = () => {
  const { data: session } = authClient.useSession();
  const setSocket = useSocketStore((state) => state.setSocket);
  const user = session?.user;

  useEffect(() => {
    if (!user?.id) return;
    //development
    const socket = io(API_URL, {
       withCredentials: true,
     });

    setSocket(socket);

    return () => {
      socket.disconnect();
      setSocket(null);
    };
  }, [user?.id,setSocket]);
  return (
     <div
      className="bg-[url('./assets/images/background.png')] bg-cover bg-no-repeat bg-center"
    >
      <Toaster />
      <Routes>
        <Route
          path="/"
          element={session ? <Navigate to="/chat" /> : <LoginPage />}
        />
        <Route
          path="/register"
          element={session ? <Navigate to="/chat" /> : <RegisterPage />}
        />
        <Route
          path="/chat"
          element={
            <ProtectedRoutes>
              <ChatPage />
            </ProtectedRoutes>
          }
        />
      </Routes>
    
    </div>
  )
}

export default App