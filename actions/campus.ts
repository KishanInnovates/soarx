"use server"

import { PrismaClient } from "@prisma/client";
import { CampusAmbassadorSchemaProps, CampusLeaderSchemaProps } from "@/schema/campus";
import { sendMail } from "@/lib/mail";
import { compileCampusApplicationTemplate } from "@/lib/emailTemplates";

const prisma = new PrismaClient();

export const createCampusAmbassador = async (data: CampusAmbassadorSchemaProps) => {
  try {
    const campusAmbassador = await prisma.campusAmbassador.create({
      data: {
        ...data,
      }
    });

    // Send email notification
    try {
      // Fetch complete user data to get all details
      const user = await prisma.user.findUnique({
        where: { id: data.userId },
        select: { 
          username: true, 
          email: true, 
          phone: true, 
          profession: true, 
          gender: true, 
          country: true, 
          college: true, 
          city: true,
          summary: true,
          image: true,
          bgImage: true,
          createdAt: true
        }
      });

      const responses = [
        { question: "Why do you want to be a Campus Ambassador for SoarX?", answer: data.WhyCampusAmbassador },
        { question: "Describe any relevant experience in event organization, marketing, or community engagement", answer: data.EventOrganization },
        { question: "List any technical skills or areas of expertise", answer: data.TechnicalSkills },
        { question: "Have you previously been part of any student organizations or clubs?", answer: data.StudentOrganizations },
        { question: "How many hours per week can you dedicate to the Campus Ambassador role?", answer: data.WeekHoursForAmbassador },
        { question: "Are you available for a six-month commitment?", answer: data.SixMonthCommitment },
        { question: "How did you hear about the SoarX Campus Ambassador Program?", answer: data.HearAboutSoarx },
        { question: "Any additional information", answer: data.AdditionalInfo || "None provided" }
      ];

      const emailBody = await compileCampusApplicationTemplate(
        user?.username || "Unknown User",
        user?.email || "Unknown Email",
        "Campus Ambassador",
        responses,
        new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        user // Pass the complete user object
      );

      await sendMail({
        to: "soarxnetwork@gmail.com",
        subject: "New Campus Ambassador Application",
        body: emailBody
      });
    } catch (emailError) {
      console.error("Failed to send email notification:", emailError);
      // Don't throw error for email failure, just log it
    }

    return campusAmbassador;
  } catch (error) {
    throw new Error(`Failed to create campus ambassador: ${error}`);
  }
};

export const createCampusLeader = async (data: CampusLeaderSchemaProps) => {
  try {
    const campusLeader = await prisma.campusLeader.create({
      data: {
        ...data,
      }
    });

    // Send email notification
    try {
      // Fetch complete user data to get all details
      const user = await prisma.user.findUnique({
        where: { id: data.userId },
        select: { 
          username: true, 
          email: true, 
          phone: true, 
          profession: true, 
          gender: true, 
          country: true, 
          college: true, 
          city: true,
          summary: true,
          image: true,
          bgImage: true,
          createdAt: true
        }
      });

      const responses = [
        { question: "Why do you want to be a Chapter Leader for SoarX?", answer: data.WhyCapterLeader },
        { question: "Describe any leadership experience you have", answer: data.LeaderShipExperience },
        { question: "Have you ever founded or led any student organizations or clubs?", answer: data.StudentOrganizations },
        { question: "How would you go about recruiting and building a core team for the SoarX chapter?", answer: data.StrategyForSoarx },
        { question: "How would you go about recruiting and building a core team for the SoarX chapter?", answer: data.CoreTeamSoarx },
        { question: "What qualities would you look for in your team members?", answer: data.QualitiesForTeam },
        { question: "How many hours per week can you commit to the SoarX chapter leader role?", answer: data.WeekHoursForChapterLeader },
        { question: "Are you available for a one-year commitment?", answer: data.OneYearCommitment },
        { question: "How did you hear about SoarX?", answer: data.HearAboutSoarx },
        { question: "Any additional information", answer: data.AdditionalInfo || "None provided" }
      ];

      const emailBody = await compileCampusApplicationTemplate(
        user?.username || "Unknown User",
        user?.email || "Unknown Email",
        "Chapter Leader",
        responses,
        new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        user // Pass the complete user object
      );

      await sendMail({
        to: "soarxnetwork@gmail.com",
        subject: "New Chapter Leader Application",
        body: emailBody
      });
    } catch (emailError) {
      console.error("Failed to send email notification:", emailError);
      // Don't throw error for email failure, just log it
    }

    return campusLeader;
  } catch (error) {
    throw new Error(`Failed to create campus leader: ${error}`);
  }
}

export const deleteCampusAmbassador = async (userId: string) => {
  try {
    const campusAmbassador = await prisma.campusAmbassador.delete({
      where: {
        userId,
      }
    });
    return campusAmbassador;
  } catch (error) {
    throw new Error(`Failed to delete campus ambassador: ${error}`);
  }
}

export const deleteCampusLeader = async (userId: string) => {
  try {
    const campusLeader = await prisma.campusLeader.delete({
      where: {
        userId,
      }
    });
    return campusLeader;
  } catch (error) {
    throw new Error(`Failed to delete campus leader: ${error}`);
  }
}

export const getCampusAmbassador = async (userId: string) => {
  try {
    const campusAmbassador = await prisma.campusAmbassador.findUnique({
      where: {
        userId,
      }
    });
    return campusAmbassador;
  } catch (error) {
    throw new Error(`Failed to get campus ambassador: ${error}`);
  }
}


export const getCampusLeader = async (userId: string) => {
  try {
    const campusLeader = await prisma.campusLeader.findUnique({
      where: {
        userId,
      }
    });
    return campusLeader;
  } catch (error) {
    throw new Error(`Failed to get campus leader: ${error}`);
  }
} 