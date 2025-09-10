import { PrismaClient } from "../generated/prisma/index.js"


const prisma = new PrismaClient()

async function main() {
    // await prisma.user.create({
    //     data: {
    //         name: 'Arafat Islam',
    //         email: 'arafat@gmail.com',
    //         profilePhoto : "https://example.com/arafat.jpg"
    //     },
    // })

    // const allUsers = await prisma.user.findMany(
        // {
        //     where: {
        //         id: {
        //             gt: 1
        //         }
        //     }
        // }
    // )
    // console.log(allUsers)

    // const findUserById = await prisma.user.findUniqueOrThrow({
    //     where: {
    //         id: 1
    //     }
    // })
    // console.log(findUserById);

    // const updateUser = await prisma.user.update({
    //     where: {
    //         id: 1
    //     },
    //     data: {
    //         name: "Arafat Islam Khan",
    //     }
    // })
    // console.log(updateUser);

    // const updateManyUser = await prisma.user.updateManyAndReturn({
    //     where: {
    //         id : {
    //             gte: 1
    //         }
    //     },
    //     data: {
    //         profilePhoto: "https://example.com/default.jpg"
    //     }
    // })
    // console.log(updateManyUser);

    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 2
    //     }
    // })
    // console.log(deleteUser);

    // const deleteManyUser = await prisma.user.deleteMany({
    //     where: {
    //         id: {
    //             gte: 2
    //         }
    //     }
    // })
    // console.log(deleteManyUser);

    const allUsers = await prisma.user.findMany({
        orderBy: {
            id: 'asc'
        },
        where: {
            email: {
                contains: '.com',
                mode: 'insensitive'
            }
        }
    })
    console.log(allUsers)


}

main()