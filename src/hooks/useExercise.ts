import {userCustomExerciseModel} from './../store/userCustomExercise/userCustomExerciseSlice';
import {Keyboard} from 'react-native';
import {useState, useEffect, useCallback} from 'react';
import {useSelector} from 'react-redux';
import {exerciseType} from '~/constants';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import Fuse from 'fuse.js';
import {RootState} from '~/store';
import {Exercise, FilterProps, RouteParams} from '~/types/exercise';

export const useExercise = (props: RouteParams) => {
  const {
    group,
    selectOneItem,
    exerciseId,
    addExercises,
    closeModal,
    showRepeat,
  } = props;

  const [loaded, setLoaded] = useState(false);
  const [isBlur, setIsBlur] = useState(false);
  const [data, setData] = useState<(userCustomExerciseModel | Exercise)[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [items, setItems] = useState<(userCustomExerciseModel | Exercise)[]>(
    [],
  );
  const [searchTxt, setSearchTxt] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [check, setCheck] = useState(false);

  const [filter, setFilter] = useState<FilterProps>({
    group: group ?? '',
    author: '',
    type: '',
  });

  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      e => {
        setKeyboardHeight(e.endCoordinates.height);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  const cleanString = useCallback((str: string) => {
    return str.replace(/[()]/g, '').toLowerCase();
  }, []);

  const isSearchMatch = useCallback(
    ({search, name}: {search: string; name: string}) => {
      if (!search) {
        return true;
      }

      const cleanedName = cleanString(name);
      const searchLower = search.toLowerCase();

      const fuse = new Fuse([cleanedName], {
        includeScore: true,
        threshold: 0.3, // Adjust threshold for sensitivity
        keys: ['name'], // Specify the key to search on
      });
      // Using a simple includes check
      if (!searchLower.includes(' ')) {
        return cleanedName.includes(searchLower);
      } else {
        const searchWords = searchLower.split(' ');
        return searchWords.every(word => {
          const fuseResults = fuse.search(word); // جستجوی هر کلمه
          return fuseResults.length > 0; // اگر نتایج وجود داشته باشد، true برمی‌گرداند
        });
      }
    },
    [cleanString],
  );

  const handelAllData = useCallback(async () => {
    setLoaded(false);
    const exercisesAll = await getDatadb(`${table.Exercises_All}`, null);
    if (exercisesAll && Array.isArray(exercisesAll)) {
      setExercises(exercisesAll);
    }
  }, []);

  const handelData = useCallback(async () => {
    if (exercises.length === 0) {
      return;
    }
    let dataAll = [];
    if (filter.author === 'Custom') {
      dataAll = userCustomExercises;
    } else {
      dataAll = [...exercises, ...userCustomExercises];
    }
    // If searchTxt is empty, return all data
    if (!searchTxt) {
      const exercisesAllData = dataAll.filter(
        p =>
          filter.group === '' ||
          (filter.group !== '' && p.group === filter.group),
      );
      setTimeout(() => {
        if (exercisesAllData && Array.isArray(exercisesAllData)) {
          setData(exercisesAllData);
        }
        const isActiveEx = exercisesAllData.find(p => p.id === exerciseId);

        if (exerciseId && isActiveEx) {
          const itemSelected = exercisesAllData?.find(p => p.id === exerciseId);
          if (itemSelected) {
            setItems([itemSelected]);
          }
        } else {
          setItems([]);
        }
        setLoaded(true);
      }, 200);

      return;
    }

    const exercisesAll = dataAll.filter(
      p =>
        filter.group === '' ||
        (filter.group !== '' && p.group === filter.group),
    );

    const userCustomExercisesAll = userCustomExercises.filter(
      p =>
        filter.group === '' ||
        (filter.group !== '' && p.group === filter.group),
    );

    const exercisesAllData = [...exercisesAll, ...userCustomExercisesAll];
    const typeId = filter.type
      ? exerciseType.find(i => i.lable === filter.type)?.value
      : null;

    // Prepare Fuse.js for searching
    const fuse = new Fuse(exercisesAllData, {
      keys: ['name'], // Specify the key to search on
      threshold: 0.3, // Adjust threshold for sensitivity
    });

    const fuseResults = fuse.search(searchTxt);
    const exercisesItems =
      fuseResults.length > 0
        ? fuseResults
            .map(result => result.item)
            .filter(
              (item, index, self) =>
                index === self.findIndex(t => t.id === item.id),
            )
        : // Extract the matched items
          exercisesAllData.filter(p =>
            isSearchMatch({search: searchTxt, name: p.name}),
          ); // Fallback to isSearchMatch

    const filteredItems = exercisesItems
      .filter(
        p =>
          p.group != null &&
          (!filter.group ||
            p.group?.toLowerCase() === filter.group?.toLowerCase()) &&
          (!filter.type || p.bodyweight === typeId) &&
          exerciseId !== p.id,
      )
      .sort((a, b) => a.name.localeCompare(b.name));

    const isActiveEx = exercisesAllData.find(p => p.id === exerciseId);

    setTimeout(() => {
      if (exerciseId && isActiveEx) {
        setData([isActiveEx].concat(filteredItems));
      } else {
        setData(filteredItems);
      }

      if (exerciseId && isActiveEx) {
        const itemSelected = exercisesAllData?.find(p => p.id === exerciseId);
        if (itemSelected) {
          setItems([itemSelected]);
        }
      } else {
        setItems([]);
      }
      setLoaded(true);
    }, 200);
  }, [
    exercises,
    filter.author,
    filter.type,
    filter.group,
    searchTxt,
    userCustomExercises,
    isSearchMatch,
    exerciseId,
  ]);
  useEffect(() => {
    setLoaded(false);
    handelData();
  }, [filter, searchTxt, userCustomExercises, exercises, handelData]);

  useEffect(() => {
    handelAllData();
  }, [handelAllData]);

  const selectItems = useCallback(
    (item: userCustomExerciseModel | Exercise) => {
      if (selectOneItem) {
        setItems(prevItems =>
          prevItems.find(p => p.id == item.id) ? [] : [item],
        );
      } else {
        setItems(prevItems =>
          prevItems.find(p => p.id == item.id)
            ? prevItems.filter(p => p.id != item.id)
            : [...prevItems, item],
        );
      }
    },
    [selectOneItem],
  );
  return {
    setIsBlur,
    selectItems,
    addExercises,
    check,
    filter,
    data,
    items,
    selectOneItem,
    closeModal,
    loaded,
    keyboardHeight,
    setFilter,
    showRepeat,
    setCheck,
    setShowFilter,
    showFilter,
    isBlur,
    setSearchTxt,
    searchTxt,
  };
};
