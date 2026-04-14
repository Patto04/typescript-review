/**
 * Value
 */

export class DateTime {
    private readonly _date: Date;

    /**
     * Creates a new DateTime instance.
     * If mo value is provided, the current date and time is udsed.
     * If valid date is provided
     * @param value
     */

    constructor(value?: Date| string) {
        const now = new Date();
        if (value) {
            const parsedDate = new Date(value);
            if (isNaN(parsedDate.getTime())) {
                throw new Error(`Invalid date: ${parsedDate}`);}
            if (parsedDate > now){
                throw new Error(`Date cannot be in the future: ${parsedDate}`);
                this._date = parsedDate;


            } else this._date = now;
        public get value()
        :
            Date
            {
                return this._date;
            }
        public
            format(locate
        :
            string = 'en-US'
        ):
            string
            {
            }
        }
    }

}