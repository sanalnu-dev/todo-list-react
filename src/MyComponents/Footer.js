import React from 'react'

export const Footer = () => {

  let footerStyle = {
    width: "100%",
    marginTop: "0"
  }

  return (
    <footer className="footer" style={footerStyle}>
      <p className="text-center m-0">
        Copyright &copy; MyTodosList.com
      </p>
    </footer>
  )
}