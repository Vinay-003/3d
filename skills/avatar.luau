local function avatar(name)
 local players=game:GetService("Players")
 local desc=Instance.new("HumanoidDescription")
 desc.TorsoColor=Color3.fromRGB(25,122,137)
 desc.LeftLegColor=Color3.fromRGB(24,28,49)
 desc.RightLegColor=desc.LeftLegColor
 desc.HeadColor=Color3.fromRGB(219,150,97)
 desc.LeftArmColor=desc.HeadColor
 desc.RightArmColor=desc.HeadColor
 local model=players:CreateHumanoidModelFromDescriptionAsync(desc,Enum.HumanoidRigType.R6)
 model.Name=name
 local animate=model:FindFirstChild("Animate")
 if animate then animate:Destroy() end
 model.Parent=workspace
 local torso=model:WaitForChild("Torso",5)
 local arm=torso["Right Shoulder"]
 arm.C0=CFrame.Angles(-1,0,0)*arm.C0.Rotation+arm.C0.Position
 local neck=torso.Neck
 neck.C0=CFrame.Angles(0,.3,0)*neck.C0.Rotation+neck.C0.Position
 return model
end
return avatar
