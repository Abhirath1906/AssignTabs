


"use client"
import { Layout, Tabs, Collapse, Menu, Divider } from "antd"
import Link from "next/link"
import "../app/styles/global.css"
import React, { useState } from "react"
import { MenuOutlined } from "@ant-design/icons";
const { Header, Sider, Content, Footer } = Layout
export default function Home() {

  const [Open, setOpen] = useState(false)

  return (

    <div>

      <Layout>
        <Sider
          collapsed={!Open}
          style={{ height: "100vh", backgroundColor: "black", color: "white" }}>
          <Menu mode="inline" theme="dark" style={{ backgroundColor: "black", marginTop: "50px", padding: "40px" }}>
            <Menu.Item><Link href="/">Menu</Link></Menu.Item>
            <Menu.Item><Link href="/">Contact</Link></Menu.Item>
          </Menu>

        </Sider>


        <Layout>
          <Header style={{ backgroundColor: "black", color: "white" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
              <MenuOutlined style={{ fontSize: "30px" }} onClick={() => setOpen(!Open)} />
              <p style={{ fontSize: "40px" }}>ABBYY</p>
            </div>
          </Header>



          <Content style={{ padding: "50px" }}>
            <p style={{ fontSize: "50px", fontWeight: "500" }}>WELCOME TO MY WEBSITE</p>
            <Divider />

            <Tabs defaultActiveKey="1">
              <Tabs.TabPane tab="Profile" key="1">
                <b>Name:</b> Abhirath<br />
                <b>Class:</b> 11RPL<br />
                <b>Age:</b> 16th<br />



              </Tabs.TabPane>
              <Tabs.TabPane tab="Settings" key="2">If you want to setting, go check to google.</Tabs.TabPane>
              <Tabs.TabPane tab="Help" key="3">

                <Collapse>
                  <Collapse.Panel header="FAQ 1" key="1">
                  If there Error in your website you can refresh it.
                  </Collapse.Panel>
                  <Collapse.Panel header="FAQ 2" key="2">
                  If there is Virus in your pc, you can delete it.
                  </Collapse.Panel>
                </Collapse>
              </Tabs.TabPane>

            </Tabs>



          </Content>


          <Footer style={{display:"flex",justifyContent:"center",backgroundColor:"black",color:"white"}}>
            <p>Cihuyyyy</p>
          </Footer>
        </Layout>

      </Layout>





    </div>
  )
}