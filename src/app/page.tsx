import { SidebarProvider, Sidebar, SidebarHeader, SidebarTrigger, SidebarContent, SidebarFooter, SidebarMenu, SidebarMenuItem  } from "@/components/ui/sidebar"
import { AppSidebarClient } from "./_AppSidebarClient"

const Home = () => {
  return (
    <SidebarProvider className="overflow-y-hidden"> 
      <AppSidebarClient>
        <Sidebar collapsible="icon" className="overflow-y-hidden">
          <SidebarHeader className="flex-row">
            <SidebarTrigger />
            <span className="text-xl text-nowrap">WDS Jobs</span>
          </SidebarHeader>
          <SidebarContent>
              { /* Content */   }
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                 { /* Content */}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
      </AppSidebarClient>
      
      <main className="flex-1">
         { /* Content */}
      </main>
    </SidebarProvider>
  )
}

export default Home