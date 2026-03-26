import React from "react"

export default function UserCardList({users}){
    return(
        <div>
            <div>Name: {users.name}</div>
            <div>Age: {users.age}</div>
            <div>Course: {users.course}</div>
        </div>
    )

}