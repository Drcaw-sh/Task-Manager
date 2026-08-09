import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../store/hooks";
import { toggleArchive, toggleFavorite } from "../../store/projectSlice";
import { Star } from "lucide-react";
import { Archive, ArchiveRestore } from "lucide-react";

type ProjectCardProps = {
  id: string;
  title: string;
  startDate: string;
  isFavorite: boolean;
  progress: number;
  isArchived: boolean;
}

const ProjectCard = ({title, startDate, id, isFavorite, progress, isArchived}: ProjectCardProps) => {

  const dispatch = useAppDispatch()

  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/projects/${id}/list`)
  }

  return (
    <div className="flex flex-row justify-between items-center">
    <div onClick={handleClick}
    className="flex flex-row justify-between
    w-full p-3 border border-y-gray-300 border-x-0">
        <div className="flex flex-col justify-center items-start
        gap-1">
          <h4 className="font-medium">
            {title}
          </h4>

          <h4 className="font-medium text-[10px] text-gray-600">
            {startDate}
          </h4>
        </div>

        <span>
          {progress}%
        </span>
    </div>

    <div className="flex flex-row justify-center items-center gap-2">
      <button onClick={(e) => {
      e.stopPropagation();
      dispatch(toggleFavorite(id));
    }}>
      <Star className="text-yellow-400 w-fit"
      size={18}
      fill={isFavorite ? "currentColor" : "none"}/>
    </button>

    <button onClick={(e) => {
      e.stopPropagation();
      dispatch(toggleArchive(id))
    }}>
      {isArchived ? (
      <ArchiveRestore size={16} className="text-gray-500"/>
    ) : (
        <Archive size={16} className="text-gray-400"/>
      )}
    </button>
    </div>
    </div>
  )
}

export default ProjectCard