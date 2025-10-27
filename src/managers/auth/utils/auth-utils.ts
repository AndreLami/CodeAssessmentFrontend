import { useInjection } from "inversify-react"
import { AuthManager } from "../auth-manager"
import { useEffect, useState } from "react"



export function useActiveAccount() {
    const authManager = useInjection(AuthManager)
    const [activeAccount, setActiveAccount] = useState(authManager.account)
    useEffect(() => {
      const unsubscribe = authManager.subscribe({
        onAuthChanged: () => {
            setActiveAccount(authManager.account)
        }
      })
  
      return () => {
        unsubscribe()
      }
    }, [])
  
    return activeAccount
}

export function useIsLoggedIn() {
    const authManager = useInjection(AuthManager)
    const [isLoggedIn, setIsLoggedIn] = useState(authManager.isLoggedIn)
    useEffect(() => {
      const unsubscribe = authManager.subscribe({
        onAuthChanged: () => {
          setIsLoggedIn(authManager.isLoggedIn)
        }
      })
  
      return () => {
        unsubscribe()
      }
    }, [])
  
    return isLoggedIn
  }
  